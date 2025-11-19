import { useEffect, useState } from "react";
import axios from "axios";
import Filters from "../components/Filters";
import CompanyCard from "../components/CompanyCard";
import CompanyTable from "../components/CompanyTable";
import Pagination from "../components/Pagination";
import CompanyModal from "../components/CompanyModal";

const API_URL = process.env.REACT_APP_API_URL;

const Home = () => {
  const [companies, setCompanies] = useState([]);
  const [total, setTotal] = useState(0);

  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);

  const [view, setView] = useState("card");
  const [selectedCompany, setSelectedCompany] = useState(null);

  const fetchCompanies = async () => {
    const res = await axios.get(API_URL, {
      params: { search, industry, location, sort, page, limit: 8 }
    });
    setCompanies(res.data.companies);
    setTotal(res.data.total);
  };

  useEffect(() => { fetchCompanies(); }, [search, industry, location, sort, page]);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Companies Directory</h2>
        <div>
          <button className={`btn btn-outline-primary me-2 ${view === "card" ? "active" : ""}`} onClick={() => setView("card")}>
            Card View
          </button>
          <button className={`btn btn-outline-primary ${view === "table" ? "active" : ""}`} onClick={() => setView("table")}>
            Table View
          </button>
        </div>
      </div>

      <Filters search={search} setSearch={setSearch}
               industry={industry} setIndustry={setIndustry}
               location={location} setLocation={setLocation}
               sort={sort} setSort={setSort} />

      {view === "card" ? (
        <div className="row">
          {companies.map(c => (
            <div className="col-md-4 mb-4" key={c._id}>
              <CompanyCard company={c} onOpen={() => setSelectedCompany(c)} />
            </div>
          ))}
        </div>
      ) : (
        <CompanyTable companies={companies} onOpen={(c) => setSelectedCompany(c)} />
      )}

      <Pagination total={total} page={page} setPage={setPage} limit={8} />

      <CompanyModal company={selectedCompany} onClose={() => setSelectedCompany(null)} />
    </>
  );
};

export default Home;
