
import React, { useState } from "react";
import "./Table.css";

function Table({ columns, data }) {

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [rowPage, setRowPage] = useState(10);

  // Sorting
  const [sortBy, setSortBy] = useState(columns[0].key);
  const [sortOrder, setSortOrder] = useState("asc");

  // Sorting Logic
  const sortedData = [...data].sort((a, b) => {

    const valueA = a[sortBy] || "";
    const valueB = b[sortBy] || "";

    if (!isNaN(valueA) && !isNaN(valueB)) {
      return sortOrder=="asc"?
      Number(valueA)-Number(valueB) 
      : Number(valueB)-Number(valueA);
    }
      return sortOrder =="asc" ?
      String(valueA).localeCompare(String(valueB))
    
      : String(valueB).localeCompare(String(valueA));
    

  });

  // Pagination Logic
  const startIndex = (currentPage - 1) * rowPage;

  const endIndex = startIndex + rowPage;

  const visibleData = sortedData.slice(
    startIndex,
    endIndex
  );

  const totalPages = Math.ceil( sortedData.length / rowPage);

  return (
    <div>

      {/* Table Controls */}
      <div className="cm-table-controls">

        {/* Rows Per Page */}
        <div>
          <label>Show Company</label>

          <select
            value={rowPage}
            onChange={(e) => {
              setRowPage(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>

          {/* <span> entries</span> */}
        </div>

        {/* Sorting */}
        <div>
          <label>Sort By </label>

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
          >
             <option value="companyName">Company Name</option>
      <option value="ownerName">Owner Name</option>
      <option value="status">Status</option>
       <option value="gstin">GSTIN</option>
        <option value="shops">Shops</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">A to Z</option>
            <option value="desc">Z to A</option>
          </select>
        </div>
 
      </div>

      {/* Table */}
      <div className="cm-table-wrap">

        <table className="cm-table">

          <thead>
            <tr>
              {columns.map((column) => (
                <th
  key={column.key}
  onClick={() => {
    if (sortBy === column.key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column.key);
      setSortOrder("asc");
    }

    setCurrentPage(1);
  }}
>
  {column.label}

  <span className="sort-icon">
    <span className={`sort-up ${
      sortBy === column.key && sortOrder === "asc" ? "active" : ""
    }`}>▲</span>

    <span className={`sort-down ${
      sortBy === column.key && sortOrder === "desc" ? "active" : ""
    }`}>▼</span>
  </span>
</th>
              ))}
            </tr>
          </thead>

          <tbody>

            {visibleData.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  No companies found
                </td>
              </tr>
            ) : (
              visibleData.map((item, index) => (
                <tr key={item.id || item._id || index}>

                  {columns.map((column) => (
                    <td key={column.key}>
                      {item[column.key] ?? "-"}
                    </td>
                  ))}

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

      {/* Pagination Buttons */}
      {data.length > 0 && (
        <div className="cm-pagination">

          <span>
            Showing {sortedData.length===0?0: startIndex+1} to{" "}
            {Math.min(startIndex + rowPage, sortedData.length)}
            {" "}of {sortedData.length} companies
          </span>

          <div className="cm-page-buttons">

            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Previous
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default Table;
