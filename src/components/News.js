import React, { useState, useEffect } from "react";

import Newsitem from "./Newsitem";
import Spinner from "./Spinner";
import InfiniteScroll from "react-infinite-scroll-component";
const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const updatenews = async (pageno) => {
    props.pr(0);
    setLoading(true);
    let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
    props.pr(30);
    let response = await fetch(url);
    response = await response.json();
    props.pr(70);
    setArticles(response.articles);
    setTotalResults(response.totalResults);
    setLoading(false);
    props.pr(100);
  };
  const fetchmore = async () => {
    let url = `https://newsapi.org/v2/top-headlines?country=${
      props.country
    }&category=${props.category}&apiKey=${props.apiKey}&page=${
      page + 1
    }&pageSize=${props.pageSize}`;
    setPage(page + 1);
    let response = await fetch(url);
    response = await response.json();
    setArticles(articles.concat(response.articles));
    setTotalResults(response.totalResults);
  };
  const capitalize = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };
  //  const handlenext = async () => {
  //
  //     setPage(page+1)
  //     updatenews();
  //   };
  //  const handleprevious = async () => {
  //
  //     setPage(page-1)
  //     updatenews();
  //   };

  // document.title = `${capitalize( props.category)} - NewsMOnkey`;
  useEffect(() => {
    updatenews();
  }, []);

  return (
    <>
      <h1
        className="text-center "
        style={{ margin: "35px 0px", marginTop: "90px" }}
      >
        NewsMOnkey - Top {capitalize(props.category)} Headlines
      </h1>

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchmore}
        hasMore={articles.length <= totalResults}
        loader={<Spinner />}
        endMessage={""}
      >
        <div className="container">
          <div className="row">
            {articles.map((e, i) => {
              return (
                <div key={i} className="col-md-4">
                  <Newsitem
                    title={e.title ? e.title.slice(0, 50) : ""}
                    description={e.description ? e.description : ""}
                    url={
                      e.urlToImage
                        ? e.urlToImage
                        : "https://miro.medium.com/v2/resize:fit:1200/1*JAhX5bzYCr0GxIsV-4Umqg.jpeg"
                    }
                    nurl={e.url}
                    author={e.author}
                    dates={e.publishedAt}
                    source={e.source.name}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </InfiniteScroll>
    </>
  );
};

export default News;
