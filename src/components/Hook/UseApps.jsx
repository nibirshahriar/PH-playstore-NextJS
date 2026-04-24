// import { useEffect, useState } from "react";

const useApps = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const res = await fetch("/data.json");
  //       // console.log("STATUS:", res.status);
  //       const data = await res.json();
  //       // console.log("DATA:", data);
  //       setApps(data);
  //     } catch (error) {
  //       console.error("Error:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchData();
  // }, []);

  return { apps, loading };
};

export default useApps;
