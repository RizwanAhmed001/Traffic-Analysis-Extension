import { createContext, useEffect, useState } from "react";

// ✅ Create Context object (will be used by components to consume data)
export const apiContext = createContext({});

function MyContext({ children }) {
  // ✅ State to store the domain (default: github.com)
  const [domain, setDomain] = useState("github.com");

  // ✅ State for visit page (monthly visits, site name, global rank)
  const [visitPage, setVisitPage] = useState({
    visit: "",
    sitename: "",
    globalrank: "",
  });

  // ✅ State for countries data
  const [countryPage, setCountryPage] = useState({});

  // ✅ State for referrers data
  const [referrersPage, setReferrersPage] = useState({});

  // ✅ Raw API response
  const [data, setData] = useState([]);

  // ✅ Converted visits array (formatted for charts)
  const [numbers, setNumbers] = useState([]);

  // ✅ Function to fetch data from SimilarWeb API
  const fetchingData = async () => {
    const res = await fetch(
      `https://data.similarweb.com/api/v1/data?domain=${domain}`
    );
    const data = await res.json();
    console.log(data); // Debugging

    // Save full API response
    setData(data);

    // Extract EstimatedMonthlyVisits (date → visits mapping)
    const visitData = data?.EstimatedMonthlyVisits || {};

    // Convert object into array of {date, visits}
    const formatted = Object.entries(visitData).map(([date, visits]) => ({
      date,
      visits,
    }));

    // ✅ Save visit page data
    setVisitPage({
      visit: visitData,
      sitename: data?.SiteName,
      globalrank: data?.GlobalRank?.Rank,
    });

    // ✅ Save numbers (for charts/graphs)
    setNumbers(formatted);

    // ✅ Save top countries
    setCountryPage(data?.TopCountryShares);

    // ✅ Save traffic sources
    setReferrersPage(data?.TrafficSources);
  };

  // ✅ Call API whenever domain changes
  useEffect(() => {
    fetchingData();
  }, [domain]);

  // ✅ Values passed to children via Context
  const value = {
    domain,
    setDomain,
    data,
    visitPage,
    numbers,
    countryPage,
    referrersPage,
  };

  // ✅ Wrap children with Context Provider
  return <apiContext.Provider value={value}>{children}</apiContext.Provider>;
}

export default MyContext;
