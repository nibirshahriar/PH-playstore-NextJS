// "use client";
import React from "react";

import AppCard from "../UI/AppCard";
import Link from "next/link";

import UseApps from "../hooks/useApps";
import { HashLoader } from "react-spinners";
// import useApps from "../Hook/UseApps";

const appsPromise = async () => {
  const res = await fetch("http://localhost:3000/data.json");
  const data = await res.json();
  return data;
};

const TrendingApps = async ({ from }) => {
  // const { apps, loading } = useApps();
  const apps = await appsPromise();
  return (
    <div className="container mx-auto my-6">
      <div className="my-8">
        <h2 className="text-3xl font-bold text-center">
          {" "}
          {from === "homepage" ? "Trending Apps" : "All apps"}{" "}
        </h2>
        <p className="text-gray-400 text-center">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      {/* {loading ? (
        <div className="flex justify-center items-center"> */}
      {/* <HashLoader color="#ad46ff" />
       */}
      {/* loading....
        </div>
      ) : ( */}
      <div className="grid grid-cols-3 gap-5">
        {apps
          ?.slice(0, from === "homepage" ? 9 : apps.length - 1)
          .map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
      </div>
      {/* )} */}
      <div className="text-center mt-4">
        <Link href={"/apps"}>
          <button className="btn bg-purple-500 text-white">View All</button>
        </Link>
      </div>
    </div>
  );
};

export default TrendingApps;
