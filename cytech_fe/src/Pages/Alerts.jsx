import React, { useEffect, useState } from "react";
import Modal from "../Components/Modal";
import axios from "axios";
const Alerts = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [tenants, setTenants] = useState([]);
  const [selectedTenant, setSelectedTenant] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [severity, setSeverity] = useState("");
  const [category, setCategory] = useState("");
  const [source, setSource] = useState("");
  const [resource, setResource] = useState("");
  const [ip, setIP] = useState("");
  const [search, setSearch] = useState("");
  const [filterSeverity, setFilterSeverity] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [alerts, setAlerts] = useState([]);
  const [totalAlerts, setTotalAlerts] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  useEffect(() => {
    const fetchTenants = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/tenants");
        setTenants(response.data);
      } catch (error) {
        console.error("Error fetching tenants:", error);
      }
    };

    fetchTenants();
  }, []);

  const fetchAlerts = async (pageNumber = 1) => {
    try {
      const response = await axios.get(
        `http://localhost:8000/api/alerts?page=${pageNumber}&page_size=${pageSize}`,
      );
      setAlerts(response.data.results);
      setTotalAlerts(response.data.total);
      setPage(response.data.page);
    } catch (error) {
      console.error("Error fetching alerts:", error);
    }
  };

  useEffect(() => {
    fetchAlerts(page);
  }, [page]);
  const handleSave = async () => {
    const payload = {
      tenant_id: selectedTenant,
      title,
      description,
      severity,
      category,
      source,
      resource,
      ip,
    };
    try {
      const response = await axios.post(
        "http://localhost:8000/api/alerts",
        payload,
      );

      setAlerts((prev) => [...prev, response.data]);
      fetchAlerts(1);
      setModalOpen(false);
      setSelectedTenant("");
      setTitle("");
      setDescription("");
      setSeverity("");
      setCategory("");
      setSource("");
      setResource("");
      setIP("");
    } catch (error) {
      console.error("Error creating alert:", error);
    }
  };
  const totalPages = Math.ceil(totalAlerts / pageSize);

  const filteredAlerts = alerts.filter((alert) => {
    return (
      alert.title.toLowerCase().includes(search.toLowerCase()) &&
      (filterSeverity ? alert.severity === filterSeverity : true) &&
      (filterCategory ? alert.category === filterCategory : true) &&
      (filterStatus ? alert.status === filterStatus : true)
    );
  });
  return (
    <div>
      <div className="flex items-center justify-between py-5">
        <h1 className="text-3xl font-bold text-gray-600">Alerts</h1>
        <button
          className="bg-blue-500 p-2 text-white rounded-xl"
          onClick={() => {
            setModalOpen(true);
          }}
        >
          + New Alert
        </button>
      </div>
      <div className="grid grid-cols-4 mb-5 gap-10">
        <input
          type="search"
          placeholder="Search"
          className="bg-white outline-none border border-gray-200 p-2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="bg-white outline-none border border-gray-200 p-2"
          value={filterSeverity}
          onChange={(e) => setFilterSeverity(e.target.value)}
        >
          <option value="">All Severity</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
          <option value="Info">Info</option>
        </select>

        <select
          className="bg-white outline-none border border-gray-200 p-2"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Acknowledged">Acknowledged</option>
          <option value="Investigation">Investigation</option>
          <option value="Resolved">Resolved</option>
          <option value="Closed">Closed</option>
        </select>

        <select
          className="bg-white outline-none border border-gray-200 p-2"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Security">Security</option>
          <option value="Performance">Performance</option>
          <option value="Availability">Availability</option>
          <option value="Compliance">Compliance</option>
          <option value="Configuration">Configuration</option>
        </select>
      </div>

      <div>
        <table className="w-full  bg-white">
          <thead>
            <tr className="uppercase ">
              <td className="p-2 border text-gray-800  border-gray-300 ">
                Alert
              </td>
              <td className="p-2 border text-gray-800  border-gray-300 ">
                Severity
              </td>
              <td className="p-2 border text-gray-800  border-gray-300 ">
                Status
              </td>
              <td className="p-2 border text-gray-800  border-gray-300 ">
                Category
              </td>
              <td className="p-2 border text-gray-800  border-gray-300 ">
                Enrichment
              </td>
              <td className="p-2 border text-gray-800  border-gray-300 ">
                Date/Time
              </td>
            </tr>
          </thead>
          <tbody>
            {filteredAlerts.map((row, index) => (
              <tr key={index} className="border-b border-gray-200 ">
                <td className="p-2">{row.title}</td>
                <td className="p-2">{row.severity}</td>
                <td className="p-2">{row.status}</td>
                <td className="p-2">{row.category}</td>
                <td className="p-2">{row.source}</td>
                <td className="p-2">
                  {" "}
                  {row.date
                    ? new Date(row.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                      })
                    : ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-center gap-2 mt-4">
          <button
            className="px-3 py-1 border rounded"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>
          <span className="px-3 py-1">
            {page} / {totalPages}
          </span>
          <button
            className="px-3 py-1 border rounded"
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>
      <Modal
        customStyle={`max-w-xl w-full  
   

  `}
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        title="New Alert"
        backgroundCustomStyle="bg-black/50 z-50"
      >
        <div>
          <label htmlFor="">Tenant</label>
          <select
            className="border my-2 outline-none border-gray-200  w-full p-2"
            name=""
            id=""
            onChange={(e) => setSelectedTenant(e.target.value)}
          >
            <option value="">Select Tenant</option>
            {tenants.map((row) => (
              <option key={row.id} value={row.id}>
                {row.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            onChange={(e) => setTitle(e.target.value)}
            className="border my-2 outline-none border-gray-200  w-full p-2"
            type="text"
          />
        </div>
        <div>
          <label htmlFor="">Description</label>
          <textarea
            className="border my-2 outline-none border-gray-200  w-full p-2"
            name=""
            id=""
            cols="30"
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label htmlFor="">Severity</label>{" "}
            <select
              className="border my-2 outline-none border-gray-200  w-full p-2"
              name=""
              id=""
              onChange={(e) => setSeverity(e.target.value)}
            >
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
              <option value="Info">Info</option>
            </select>
          </div>
          <div>
            <label htmlFor="">Category</label>{" "}
            <select
              className="border my-2 outline-none border-gray-200  w-full p-2"
              name=""
              id=""
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Performance">Performance</option>
              <option value="Availability">Availability</option>
              <option value="Compliance">Compliance</option>
              <option value="Configuration">Configuration</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="">
            Source <span className="text-red-500">*</span>
          </label>
          <input
            className="border my-2 outline-none border-gray-200  w-full p-2"
            type="text"
          />
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div>
            <label htmlFor="">Affected Resources</label>{" "}
            <input
              className="border my-2 outline-none border-gray-200  w-full p-2"
              type="text"
              onChange={(e) => setResource(e.target.value)}
              placeholder="service"
            />
          </div>
          <div>
            <label htmlFor="">IP Address</label>{" "}
            <input
              className="border my-2 outline-none border-gray-200  w-full p-2"
              type="text"
              placeholder="0.0.0.0"
              onChange={(e) => setIP(e.target.value)}
            />
          </div>
        </div>
        <button
          onClick={handleSave}
          className="bg-blue-500 w-full p-2 mt-4 text-white rounded-xl cursor-pointer"
        >
          Create Alert
        </button>
      </Modal>
    </div>
  );
};

export default Alerts;
