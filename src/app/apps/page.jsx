import TrendingApps from "@/components/homepage/TrendingApps";
import React from "react";

export const metadata = {
  title: "PH playStore | Apps page",
  description: "This is an application management website",
};
const AppsPage = () => {
  return (
    <div>
      <TrendingApps from='apps'/>
    </div>
  );
};

export default AppsPage;
