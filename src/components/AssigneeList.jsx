
import { useEffect, useState } from "react";

function AssigneeList() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Pagination states
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  useEffect(() => {
    const fetchAssignees = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:3001/issues");

        if (!response.ok) {
          throw new Error("Failed to fetch issue details");
        }

        const data = await response.json();
        setIssues(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAssignees();
  }, []);

  // Pagination calculations
  const totalItems = issues.length;
  const totalPages = Math.ceil(totalItems / pageSize);

  const startIndex = (page - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);

  const paginatedIssues = issues.slice(startIndex, endIndex);

  // Handle page change
  const handlePageChange = (newPage) => {
    setPage(Math.max(1, Math.min(newPage, totalPages)));
  };

  // Handle rows per page
  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
    setPage(1);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">

      {/* Header */}
      <div className="border-b border-slate-200 p-5 dark:border-slate-700">
        <h1 className="text-lg font-semibold text-slate-900 dark:text-white">
           Assignees Name
        </h1>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">

          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            <tr>
              <th className="px-5 py-3">Issue ID</th>
              <th className="px-5 py-3">Assignee Name</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">

            {loading ? (
              <tr>
                <td colSpan="2" className="px-5 py-6 text-center">
                  Loading...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="2" className="px-5 py-6 text-center text-red-500">
                  {error}
                </td>
              </tr>
            ) : issues.length === 0 ? (
              <tr>
                <td colSpan="2" className="px-5 py-6 text-center text-slate-500">
                  No issues found.
                </td>
              </tr>
            ) : (
              paginatedIssues.map((issue) => (
                <tr
                  key={issue.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <td className="px-5 py-4 font-medium text-slate-700 dark:text-slate-300">
                    #{issue.id}
                  </td>

                  <td className="px-5 py-4 text-slate-900 dark:text-white">
                    {issue.assignee || "Unassigned"}
                  </td>
                </tr>
              ))
            )}

          </tbody>
        </table>
      </div>

      {/* Pagination */}
   
{/* Pagination */}
{!loading && !error && issues.length > 0 && (
  <div className="flex w-full min-w-0 flex-col gap-4 border-t border-slate-200 px-3 py-4 dark:border-slate-700 sm:flex-row sm:items-center sm:justify-between sm:px-5">

    {/* Left: Pagination controls */}
    <div className="flex w-full min-w-0 items-center justify-between gap-2 sm:w-auto sm:justify-start">

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
          className="rounded-lg border border-slate-300 px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 sm:px-3 sm:text-sm"
        >
          Previous
        </button>

        <button
          type="button"
          onClick={() => handlePageChange(page + 1)}
          disabled={page === totalPages}
          className="rounded-lg border border-slate-300 px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 sm:px-3 sm:text-sm"
        >
          Next
        </button>
      </div>

      <span className="whitespace-nowrap text-xs font-medium text-slate-600 dark:text-slate-400 sm:text-sm">
        Page {page} of {totalPages}
      </span>
    </div>

    {/* Right: Rows per page */}
    <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
      <label
        htmlFor="assigneePageSize"
        className="whitespace-nowrap text-xs text-slate-500 dark:text-slate-400"
      >
        Rows per page
      </label>

      <select
        id="assigneePageSize"
        value={pageSize}
        onChange={handlePageSizeChange}
        className="w-[75px] rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      >
        <option value={5}>5</option>
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={50}>50</option>
      </select>
    </div>

  </div>
)}


    </div>
  );
}

export default AssigneeList;
