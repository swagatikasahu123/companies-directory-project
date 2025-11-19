const CompanyCard = ({ company, onOpen }) => {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <h5>{company.name}</h5>
        <p><strong>Industry:</strong> {company.industry}</p>
        <p><strong>Location:</strong> {company.location}</p>
        <p className="text-muted">{company.description}</p>

        <button className="btn btn-primary btn-sm" onClick={onOpen}>Details</button>
      </div>
    </div>
  );
};

export default CompanyCard;
