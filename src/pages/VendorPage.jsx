import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import MenuList from '../components/MenuList.jsx'

function VendorPage() {
  const { id } = useParams()
  const { vendor, menu, loading, error } = useVendor(id)

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">The vendor you requested does not exist.</p>
        <Link to="/">Back to vendors</Link>
      </section>
    )
  }

  const itemsWithVendor = menu.map((item) => ({
    ...item,
    vendorId: vendor.id,
    vendorName: vendor.name,
  }))

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">Menu: {vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <MenuList items={itemsWithVendor} />
    </section>
  )
}

export default VendorPage