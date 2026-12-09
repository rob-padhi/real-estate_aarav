import { APIError, slugField, type CollectionBeforeValidateHook, type CollectionConfig } from 'payload'
import { administrator, publishedOrAdministrator } from '../access'

const validateProject: CollectionBeforeValidateHook = ({ data }) => {
  if (!data) return data
  if (data.areaMin && data.areaMax && data.areaMin > data.areaMax) {
    throw new APIError('Minimum area cannot be greater than maximum area.', 400)
  }
  const keys = new Set<string>()
  for (const unit of data.units ?? []) {
    const key = `${unit.tower || ''}:${unit.unitNumber || ''}`.trim().toLowerCase()
    if (keys.has(key)) throw new APIError('Each tower + unit number must be unique within a project.', 400)
    keys.add(key)
  }
  return data
}

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Project', plural: 'Projects' },
  admin: {
    useAsTitle: 'name',
    group: 'Website',
    defaultColumns: ['name', 'location', 'constructionStatus', '_status', 'updatedAt'],
    description: 'Manage project details, dated photo updates, hero banners and individual unit plans. Save drafts, then publish when ready.',
  },
  defaultSort: 'name',
  versions: { drafts: true, maxPerDoc: 20 },
  access: {
    create: administrator,
    read: publishedOrAdministrator,
    update: administrator,
    delete: administrator,
    readVersions: administrator,
  },
  hooks: { beforeValidate: [validateProject] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slugField({ useAsSlug: 'name' }),
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Project details',
          fields: [
            { name: 'location', type: 'text', required: true, admin: { description: 'For example: Whitefield, Bengaluru' } },
            { name: 'address', type: 'textarea', label: 'Full site address' },
            {
              name: 'constructionStatus', type: 'select', required: true, defaultValue: 'ongoing',
              options: [{ label: 'Ongoing', value: 'ongoing' }, { label: 'Completed', value: 'completed' }],
            },
            { name: 'tagline', type: 'text', label: 'Short introduction' },
            { name: 'description', type: 'textarea', required: true },
            { name: 'startingPrice', type: 'number', min: 0, required: true, admin: { description: 'Starting price in Indian rupees, e.g. 9500000. Taxes/registration extra.' } },
            { name: 'configurations', type: 'select', required: true, hasMany: true, options: ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5 BHK'] },
            { type: 'row', fields: [
              { name: 'areaMin', label: 'Minimum area (sq. ft.)', type: 'number', min: 1, required: true },
              { name: 'areaMax', label: 'Maximum area (sq. ft.)', type: 'number', min: 1, required: true },
            ] },
            { name: 'amenities', type: 'array', admin: { initCollapsed: true }, fields: [{ name: 'name', type: 'text', required: true }] },
            { name: 'reraNumber', label: 'RERA registration number', type: 'text', admin: { description: 'Only enter verified registration information.' } },
            { name: 'featured', type: 'checkbox', defaultValue: false },
          ],
        },
        {
          label: 'Hero banner',
          fields: [
            { name: 'heroImage', label: 'Project hero / listing image', type: 'upload', relationTo: 'media', required: true },
            { name: 'heroCaption', type: 'text' },
            { name: 'heroIsIllustration', label: 'Label hero as artist’s impression', type: 'checkbox', defaultValue: false },
          ],
        },
        {
          label: 'Dated photo gallery',
          description: 'Add real site photos with their capture dates. The website integration can group them by month and year.',
          fields: [
            {
              name: 'gallery', type: 'array', label: 'Project photographs', admin: { initCollapsed: true },
              fields: [
                { name: 'image', type: 'upload', relationTo: 'media', required: true },
                { name: 'caption', type: 'text', required: true },
                { name: 'capturedAt', label: 'Photo capture date', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'dd MMM yyyy' }, description: 'Date the photo was taken, not the upload date. Use the same day for all images in a monthly update if the exact day is unknown.' } },
                { name: 'category', type: 'select', required: true, defaultValue: 'construction', options: [
                  { label: 'Construction update', value: 'construction' },
                  { label: 'Project exterior', value: 'exterior' },
                  { label: 'Amenities / landscaping', value: 'amenities' },
                  { label: 'Interior', value: 'interior' },
                ] },
                { name: 'isIllustration', label: 'Artist’s impression (not a real site photo)', type: 'checkbox', defaultValue: false },
              ],
            },
          ],
        },
        {
          label: 'Unit plans',
          description: 'Upload separate plan images for each apartment unit, not a building exterior. Unit numbers must be unique within each tower.',
          fields: [
            {
              name: 'units', type: 'array', label: 'Individual units', admin: { initCollapsed: true },
              fields: [
                { type: 'row', fields: [
                  { name: 'tower', type: 'text', required: true, admin: { description: 'For example: Tower 01' } },
                  { name: 'unitNumber', type: 'text', required: true, admin: { description: 'For example: 501' } },
                  { name: 'floor', type: 'text', required: true },
                ] },
                { name: 'configuration', type: 'select', required: true, options: ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5 BHK'] },
                { name: 'superBuiltUpArea', label: 'Super built-up area (sq. ft.)', type: 'number', required: true, min: 1 },
                { name: 'price', label: 'Unit price (INR)', type: 'number', min: 0, admin: { description: 'Optional full price in rupees, e.g. 12000000 for ₹1.2 Cr. Used for Dimensions starting prices and 3D unit cards once the website is connected. Leave blank to show Price on request. Taxes/registration extra.' } },
                { name: 'carpetArea', label: 'Carpet area (sq. ft.)', type: 'number', min: 1 },
                { name: 'facing', type: 'select', options: ['North', 'South', 'East', 'West', 'North-east', 'North-west', 'South-east', 'South-west'] },
                { name: 'plan3d', label: '3D furnished unit-plan image', type: 'upload', relationTo: 'media', required: true },
                { name: 'plan2d', label: '2D floor-plan image (optional)', type: 'upload', relationTo: 'media' },
                { name: 'notes', type: 'textarea', admin: { description: 'Plan disclaimer or specification notes.' } },
              ],
            },
          ],
        },
      ],
    },
  ],
}
