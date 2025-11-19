import Company from "../models/Company.js";

// GET LIST (with filters, search, sort, pagination)
export const getCompanies = async (req, res) => {
  try {
    const { search, industry, location, sort, page = 1, limit = 8 } = req.query;
    const query = {};

    if (search) query.name = { $regex: search, $options: "i" };
    if (industry) query.industry = industry;
    if (location) query.location = location;

    let sortOption = { createdAt: -1 };
    if (sort === "name-asc") sortOption = { name: 1 };
    if (sort === "name-desc") sortOption = { name: -1 };

    const skip = (page - 1) * limit;

    const companies = await Company.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    const total = await Company.countDocuments(query);

    res.json({ companies, total });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET SINGLE
export const getCompanyById = async (req, res) => {
  const company = await Company.findById(req.params.id);
  if (!company) return res.status(404).json({ message: "Not found" });
  res.json(company);
};

// CREATE
export const createCompany = async (req, res) => {
  const newCompany = await Company.create(req.body);
  res.status(201).json(newCompany);
};

// UPDATE
export const updateCompany = async (req, res) => {
  const updated = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

// DELETE
export const deleteCompany = async (req, res) => {
  await Company.findByIdAndDelete(req.params.id);
  res.json({ message: "Company deleted" });
};
