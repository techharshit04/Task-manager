// 10 Sept , api , by chatgpt



import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Api() {
  let [name, setName] = useState("");
  let [data, setdata] = useState([]);
  let [loading, setLoading] = useState(false);

  let api = "https://jsonplaceholder.typicode.com/posts";

  // axios get
  let getdata = () => {
    setLoading(true);
    axios
      .get(api)
      .then((res) => {
        setdata(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  // axios post
  let post = () => {
    axios
      .post(
        api,
        { name: "raj" },
        {
          headers: {
            "Content-Type": "application/json",
            token: "xyz",
          },
        }
      )
      .then((res) => console.log(res))
      .catch((err) => console.log(err));
  };

  // axios update
  let updatehandler = (id, title) => {
    axios
      .put(
        api + "/" + id,
        { title },
        {
          headers: { token: "xyz" },
        }
      )
      .then((res) => console.log(res))
      .catch((err) => console.log(err));
  };

  // axios delete
  let deletehandler = (id) => {
    axios
      .delete(api + "/" + id, {
        headers: { token: "xyz" },
      })
      .then((res) => console.log(res))
      .catch((err) => console.log(err));
  };

  // fetch data on mount
  useEffect(() => {
    getdata();
  }, []);

  return (
    <div>
      {loading ? (
        <div className="w-full h-[100vh] flex justify-center items-center ">
          <div className="loader">loader...</div>
        </div>
      ) : (
        <div className="data flex justify-center items-center gap-10 p-3 flex-wrap">
          {data.map((v, i) => {
            return (
              <div
                key={v.id}
                className="w-100 h-auto bg-blue-500 text-white p-4"
              >
                <h1>{v.userId}</h1>
                <h2>{v.title}</h2>
                <p>{v.body}</p>
                <button className="border p-3 hover:animate-pulse bg-black">
                  View Details
                </button>
                <button
                  onClick={() => deletehandler(v.id)}
                  className="ml-2 border p-2 bg-red-600"
                >
                  Delete
                </button>
                <button
                  onClick={() => updatehandler(v.id, v.title)}
                  className="ml-2 border p-2 bg-green-600"
                >
                  Update
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}


