const Pagination = ({ total, page, setPage, limit }) => {
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="d-flex justify-content-center">
      <button className="btn btn-secondary mx-2" disabled={page === 1} onClick={() => setPage(page - 1)}>
        Prev
      </button>
      <span className="mt-2">Page {page} / {totalPages}</span>
      <button className="btn btn-primary mx-2" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
        Next
      </button>
    </div>
  );
};

export default Pagination;
