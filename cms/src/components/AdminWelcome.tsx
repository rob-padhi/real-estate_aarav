export function AdminWelcome() {
  return <section className="aarav-welcome" aria-labelledby="aarav-cms-title">
    <p className="aarav-welcome__eyebrow">AARAV SPACES · WEBSITE MANAGEMENT</p>
    <h2 id="aarav-cms-title">A home for every project story.</h2>
    <p>Manage project details, replace hero banners, add dated site photographs and upload individual 3D unit plans. Save a draft while editing; publish when your content is ready.</p>
    <div className="aarav-welcome__links">
      <a href="/admin/collections/projects">Manage projects →</a>
      <a href="/admin/collections/media">Open media library →</a>
    </div>
    <p className="aarav-welcome__notice">Media uploads are public website assets, including files attached to drafts. Do not upload private documents. Publishing here does not update the existing demo website until its CMS data integration is connected.</p>
  </section>
}
