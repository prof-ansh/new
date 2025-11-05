import "./App.css";
import React, { useState } from "react";
import Navbar from "./components/Navbar";
import News from "./components/News";
import LoadingBar from "react-top-loading-bar";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
let pagesize = 5;
const apin = process.env.React_APP_API;

export default function App() {
  const [progress, setProgress] = useState(0);
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          {" "}
          <LoadingBar
            color="	#28A197"
            onLoaderFinished={() => setProgress(0)}
            progress={progress}
          />
          <Navbar />{" "}
          <News
            key="general"
            apiKey={apin}
            pr={setProgress}
            pageSize={pagesize}
            country="us"
            category="general"
          />{" "}
        </>
      ),
    },
    {
      path: "/business",
      element: (
        <>
          <LoadingBar
            color="	#28A197"
            onLoaderFinished={() => setProgress(0)}
            progress={progress}
          />
          <Navbar />
          <News
            key="business"
            apiKey={apin}
            pageSize={pagesize}
            pr={setProgress}
            country="us"
            category="business"
          />
        </>
      ),
    },
    {
      path: "/health",
      element: (
        <>
          <LoadingBar
            color="	#28A197"
            onLoaderFinished={() => setProgress(0)}
            progress={progress}
          />
          <Navbar />
          <News
            key="health"
            apiKey={apin}
            pageSize={pagesize}
            pr={setProgress}
            country="us"
            category="health"
          />
        </>
      ),
    },
    {
      path: "/entertainment",
      element: (
        <>
          <LoadingBar
            color="	#28A197"
            onLoaderFinished={() => setProgress(0)}
            progress={progress}
          />
          <Navbar />
          <News
            key="entertainment"
            apiKey={apin}
            pageSize={pagesize}
            pr={setProgress}
            country="us"
            category="entertainment"
          />
        </>
      ),
    },
    {
      path: "/science",
      element: (
        <>
          <LoadingBar
            color="	#28A197"
            onLoaderFinished={() => setProgress(0)}
            progress={progress}
          />
          <Navbar />
          <News
            key="science"
            pageSize={pagesize}
            apiKey={apin}
            country="us"
            pr={setProgress}
            category="science"
          />
        </>
      ),
    },
    {
      path: "/sports",
      element: (
        <>
          <LoadingBar
            color="	#28A197"
            onLoaderFinished={() => setProgress(0)}
            progress={progress}
          />
          <Navbar />
          <News
            key="sports"
            pageSize={pagesize}
            apiKey={apin}
            country="us"
            category="sports"
            pr={setProgress}
          />
        </>
      ),
    },
    {
      path: "/technology",
      element: (
        <>
          <LoadingBar
            color="	#28A197"
            onLoaderFinished={() => setProgress(0)}
            progress={progress}
          />
          <Navbar />
          <News
            key="technology"
            apiKey={apin}
            pr={setProgress}
            pageSize={pagesize}
            country="us"
            category="technology"
          />
        </>
      ),
    },
  ]);
  return <RouterProvider router={router} />;
}
