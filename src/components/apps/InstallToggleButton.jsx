"use client";

import { InstallAppsContext } from "@/context/install.context";
import React, { useContext } from "react";
import { toast } from "react-toastify";

const InstallToggleButton = ({ app }) => {
  const { installedApps, setInstalledApps } = useContext(InstallAppsContext);

  const handleInstallNow = () => {
    // console.log("x");
    setInstalledApps([...installedApps, app]);
    toast.success(`${app.title} is installed!`);
  };

  const isInstalled = installedApps.find((a) => a.id === app.id);

  return (
    <button
      disabled={isInstalled ? true : false}
      className={`btn ${isInstalled ? "opacity-100" : "bg-purple-500"} text-white`}
      onClick={handleInstallNow}
    >
      Install Now
    </button>
  );
};

export default InstallToggleButton;
