const CompanyTable = ({ companies, onOpen }) => (
  <table className="table table-striped">
    <thead>
      <tr>
        <th>Name</th>
        <th>Industry</th>
        <th>Location</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      {companies.map(c => (
        <tr key={c._id}>
          <td>{c.name}</td>
          <td>{c.industry}</td>
          <td>{c.location}</td>
          <td>
            <button className="btn btn-outline-primary btn-sm" onClick={() => onOpen(c)}>
              View
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default CompanyTable;
