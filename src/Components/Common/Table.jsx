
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

    if (sortOrder === "asc") {
      return String(valueA).localeCompare(String(valueB));
    } else {
      return String(valueB).localeCompare(String(valueA));
    }

  });

  // Pagination Logic
  const startIndex = (currentPage - 1) * rowPage;

  const endIndex = startIndex + rowPage;

  const visibleData = sortedData.slice(
    startIndex,
    endIndex
  );

  const totalPages = Math.ceil( data.length / rowPage);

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
                <th key={column.key}>
                  {column.label}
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
            Showing {startIndex + 1} to{" "}
            {Math.min(startIndex + rowPage, data.length)}
            {" "}of {data.length} companies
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
