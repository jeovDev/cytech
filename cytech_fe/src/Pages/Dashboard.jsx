import React, { useEffect, useState } from "react";
import Card from "../Components/Card";
import axios from "axios";
import { Hotel } from "lucide-react";
import Modal from "../Components/Modal";
const Dashboard = () => {
  const [tenants, setTenants] = useState([]);
  const [selectedTenant, setSelectedTenant] = useState([]);
  const [selectedAlert, setSelectedAlert] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);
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

  useEffect(() => {
    if (!selectedTenant) return;

    const fetchTenants = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8000/api/alerts/${selectedTenant.id}`,
        );
        setSelectedAlert(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching tenants:", error);
      }
    };

    fetchTenants();
  }, [selectedTenant]);
  const viewAlertByTenant = (data, isModal) => {
    setModalOpen(isModal);

    if (data) {
      setSelectedTenant(data);
    }
    // console.log(data);
  };
  return (
    <div>
      <div>
        <h1 className="font-bold text-2xl">Dashboard</h1>
        <div className="grid grid-cols-4 mt-5 gap-8">
          <Card title={"TOTAL ALERTS"} total={18} />
          <Card title={"CRITICAL"} total={4} />
          <Card title={"OPEN"} total={10} />
          <Card title={"RESOLVED"} total={10} />
        </div>
        <div>
          <h1 className="font-semibold text-lg mx-2 my-5">
            Recent Alerts By Tenant
          </h1>
        </div>
        <div className="grid grid-cols-4 gap-5">
          {tenants.map((row) => (
            <div
              className="bg-white border border-gray-200 shadow-2xl p-5"
              key={row.id}
            >
              <div className="flex">
                <div className="flex items-center text-blue-200 p-2  rounded-full text-gray-800 ">
                  <Hotel />{" "}
                </div>
                <div className="ml-2">
                  <div className="font-bold text-[18px] uppercase flex items-center gap-2">
                    {row.name}{" "}
                    <span className="border border-gray-300 text-xs px-2 rounded-xl">
                      {row.slug}
                    </span>
                  </div>
                  <p className="text-gray-500 text-[15px]">{row.description}</p>
                </div>
              </div>
              <div
                onClick={() => viewAlertByTenant(row, true)}
                className="w-full flex cursor-pointer  ml-8 text-blue-500 text-sm underline p-3 items-center "
              >
                View Alerts For this tenant
              </div>
            </div>
          ))}
        </div>
      </div>
      <Modal
        customStyle={`max-w-4xl w-full  
   

  `}
        isOpen={isModalOpen}
        onClose={() => viewAlertByTenant(null, false)}
        title="Tenant Alert"
        backgroundCustomStyle="bg-black/50 z-50"
      >
        <div>
          <div className="border border-gray-200 mb-2 p-2">
            {" "}
            <div className="flex justify-between items-center">
              {" "}
              <div className="flex mb-1">{selectedTenant.name}</div>
              <div className="border px-2 border-gray-200 rounded-xl">
                {" "}
                {selectedTenant.slug}
              </div>
            </div>
            <div className="flex mb-3">{selectedTenant.description}</div>
          </div>

          <table className="w-full  bg-white">
            <thead>
              <tr className="uppercase text-sm ">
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
              {selectedAlert.map((row) => (
                <tr className="border-b border-gray-200 ">
                  <td className="p-2 "> {row.title} </td>
                  <td className="p-2 "> {row.severity} </td>
                  <td className="p-2 "> status </td>
                  <td className="p-2 "> {row.category} </td>
                  <td className="p-2 "> {row.source} </td>
                  <td className="p-2 "> {row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Modal>
    </div>
  );
};

export default Dashboard;
