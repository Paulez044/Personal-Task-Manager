import { useEffect } from "react";
import { useState } from "react";

// custom hook to fetch data from a provided URL inside a container called base URL in app.jsx
export const useFetch = (url) => {
  // state to store the fetched data from the database
  const [data, setData] = useState(null);

  // loading state
  const [loading, setLoading] = useState(true);

  // Error state
  const [error, setError] = useState(null);

  // useEffect hook to perform side effects (data fetching in this case)

  useEffect(() => {
    const getData = async () => {
      //Async function to fetch data
      const response = await fetch(url); // fetch data from the provided baseURL in App.jsx
      const jData = await response.json(); // parse response JSON data and keep inside jData

      setData(jData.tasks ? jData.tasks : jData.task);
      setLoading(false);

      console.log(jData);
    };

    setTimeout(async () => {
      try {
        await getData();
      } catch (error) {
        console.log(error);
        setError("Oops something went wrong");
        setLoading(false);
      }
    }, 3000);
  }, []);

  return { data, setData, loading, error }; // Return an object containing data to the useFetch
};
