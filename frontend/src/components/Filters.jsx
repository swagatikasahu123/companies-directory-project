const Filters = ({ search, setSearch, industry, setIndustry, location, setLocation, sort, setSort }) => (
  <div className="card p-3 mb-4">
    <div className="row g-2">
      
      <div className="col-md-3">
        <input className="form-control" placeholder="Search..." value={search} onChange={(e)=> setSearch(e.target.value)} />
      </div>

      <div className="col-md-3">
        <select className="form-control" value={industry} onChange={(e)=> setIndustry(e.target.value)}>
          <option value="">All Industries</option>
          <option value="IT">IT</option>
          <option value="Finance">Finance</option>
          <option value="Health">Health</option>
        </select>
      </div>

      <div className="col-md-3">
        <select className="form-control" value={location} onChange={(e)=> setLocation(e.target.value)}>
          <option value="">All Locations</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Mumbai">Mumbai</option>
        </select>
      </div>

      <div className="col-md-3">
        <select className="form-control" value={sort} onChange={(e)=> setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="name-asc">Name A-Z</option>
          <option value="name-desc">Name Z-A</option>
        </select>
      </div>

    </div>
  </div>
);

export default Filters;
