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



//


// import axios from 'axios';
// import React, { useEffect, useState } from 'react'

// export default function Api() {
//     let [name, setName] = useState("");
//         let [data, setdata] = useState("");
//     let [loading, setLoading] = useState(false)
//     let api = "https://jsonplaceholder.typicode.com/posts";

//     // axios get
//     let getdata = () => {
//         axios.get(api).then((res) => {
//             console.log(res)
//         }).catch((err) => { console.log(err) })
//     }

//     // axios post
//     let post = () => {
//         axios.post(api, { name: "raj" }, {
//             headers: {
//                 "Content-Type": "application/json",
//                 token: "xyz"
//             }
//         }).then((res) => { console.log(res) })
//             .catch((err) => { console.log(err) })
//     }

//  // axios , update
// let updatehandler = (id, title) => {
//     axios.put(api + "/" + id, { title }, {
//         headers: {
//             token: "xyz"
//         }
//     }).then((res) => { console.log(res) })
//         .catch((err) => { console.log(err) })
// }

// // delete , axios
// let deletehandler = (id, title) => {
//     axios.delete(api + "/" + id, { title }, {
//         headers: {
//             token: "xyz"
//         }
//     }).then((res) => { console.log(res) })
//         .catch((err) => { console.log(err) })
// }
//     return (
//         <div>
//             {!data || loading ? <div className='w-full h-[100vh] flex justify-center items-center '><div className='loader'>loader</div></div>
//                 :
//                 <div className="data flex justify-center items-center gap-10 p-3 flex-wrap">
//                     {data.map((v, i) => {
//                         return (
//                             <div className='w-100 h-auto bg-blue-500  text-white p-4 '>
//                                 <h1>{v.userId}</h1>
//                                 <h2> {v.title}</h2>
//                                 <p>{v.body}</p>
//                                 <button className='border p-3   hover:animate-pulse bg-black   '>View Details</button>
//                                 <button onClick={deletehandler(v.id)}>delete</button>
//                                 <button onClick={updatehandler(v.id,v.title)}>update</button>
//                             </div>
//                         )
//                     })}
//                 </div>
//             }

//         </div>
//     )
// }








// // 10 Sept , api



// import React, { useEffect, useState } from 'react'

// export default function Api() {
//     let [name, setName] = useState("");
//     let [loading, setLoading] = useState(false)
//     let api = "https://jsonplaceholder.typicode.com/posts";
//     let submithandler = (e) => {
//         fetch(api,
//             {
//                 method: "POST",
//                 body: JSON.stringify({ name }),
//                 headers: {
//                     "Content-Type": "application/json"
//                 }
//             }).then((result) => result.json())
//         .then((res) => {console.log(res)
//         }).catch((err) => {console.log(err)});
//     }
//     let deletehandler = (id) => {
//         fetch("https://jsonplaceholder.typicode.com/posts/" + id, {
//             method: "DELETE",
//             headers: {
//                 authorization: "TOKEN"
//             }
//         }).then((result) => { return result.json() })
//             .then((res) => { console.log(res) })
//             .catch((err) => { console.log(err) });
//     }


//     let updatehandler = (id) => {
//         fetch("https://jsonplaceholder.typicode.com/posts/" + id, {
//             method: "PUT",
//             body: JSON.stringify({ name: "raa" }),
//             headers: {
//                 authorization: "TOKEN"
//             }
//         }).then((result) => { return result.json() })
//             .then((res) => { console.log(res) })
//             .catch((err) => { console.log(err) });
//     }
//     return (
//         <div>
//             {!data || loading ? <div className='w-full h-[100vh] flex justify-center items-center '><div className='loader'>loader</div></div>
//                 :
//                 <div className="data flex justify-center items-center gap-10 p-3 flex-wrap">
//                     {data.map((v, i) => {
//                         return (
//                             <div className='w-100 h-auto bg-blue-500  text-white p-4 '>
//                                 <h1>{v.userId}</h1>
//                                 <h2> {v.title}</h2>
//                                 <p>{v.body}</p>
//                                 <button className='border p-3   hover:animate-pulse bg-black   '>View Details</button>
//                             </div>
//                         )
//                     })}
//                 </div>
//             }

//         </div>
//     )
// }







// // // 9 sept , api

// import React, { useEffect, useState } from 'react'
 
// export default function Api() {
//     let [data, setdata] = useState([]);
//     let [loading, setLoading] = useState(true)
//     let api = "https://jsonplaceholder.typicode.com/posts";//get
//     let getdata = () => {   //   This function getdata calls an API, converts the response to JSON, saves it into React state using setdata, and handles errors.
//         fetch(api).then((result) => result.json()).then((res) => {    //  The .then() method is called on a Promise object and allows you to attach callback functions that will be executed when the Promise is resolved. It takes up to two arguments:
//             setdata(res);
//             setTimeout(() => {
//                 setLoading(false)
//             }, 2000);
//         }).catch((err) => {
//             console.log(err);
//             setTimeout(() => {
//                 setLoading(false)
//             }, 2000);
//         });
//     }
 
//     useEffect(() => {
//         getdata();
//     }, [])
//     return (
//         <div className=''>
//             {!data || loading ? <div className='w-full h-[100vh] flex justify-center items-center '><div className='loader'>loader</div></div>
//                 :
//                 <div className="data flex justify-center items-center gap-10 p-3 flex-wrap">
//                     {data.map((v, i) => {
//                         return (
//                             <div className='w-100 h-auto bg-blue-500  text-white p-4 '>
//                                 <h1>{v.userId}</h1>
//                                 <h2> {v.title}</h2>
//                                 <p>{v.body}</p>
//                                 <button className='border p-3   hover:animate-pulse bg-black   '>View Details</button>
//                             </div>
//                         )
//                     })}
//                 </div>
//             }
 
//         </div>
//     )
// }
 
 






// // 9 sept  ,  api



// import React, { useEffect, useState } from 'react'
 
// export default function Api() {
//     let [name, setName] = useState("");
//     let [loading, setLoading] = useState(false)
//     let api = "https://jsonplaceholder.typicode.com/posts";//get
 
//     let submithandler = (e) => {
//         e.preventDefault();
//         setLoading(true)
//         fetch(api,
//             {
//                 method: "POST",
//                 body: JSON.stringify({ name }),
//                 headers: {
//                     "Content-Type": "application/json"
//                 }
//             }
//         ).then((result) => result.json()).then((res) => {
//             console.log(res)
//             setTimeout(() => {
//                 setLoading(false)
//             }, 2000);
//         }).catch((err) => {
//             console.log(err);
//             setTimeout(() => {
//                 setLoading(false)
//             }, 2000);
//         });
//     }
//     return (
//         <div>
//             <form onSubmit={submithandler} className='bg-red-200 text-white'>
//                 <input type="text" value={name} onChange={(e) => { setName(e.target.value) }} />
//                 <button>{loading && <div className='loader'></div>}submit</button>
//             </form>
//         </div>
//     )
// }
 
 