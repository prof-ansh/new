import React from "react";

export function Newsitem(props) {
  return (
    <div className="my-3">
      <div className="card">
        <span
          className=" badge rounded-pill bg-danger"
          style={{
            display: "flex",
            justifyContent: "flex-end",
            position: "absolute",
            right: "0",
          }}
        >
          {props.source}
        </span>
        <img src={props.url} className="card-img-top" alt="..." />
        <h5 className="card-title">{props.title}...</h5>
        <div className="card-body">
          <p className="card-text">{props.description}</p>
          <p className="card-text">
            <small className="text-muted">
              By {props.author ? props.author : "Unknown"} on{" "}
              {new Date(props.dates).toUTCString()}
            </small>
          </p>
          <a href={props.nurl} className="btn btn-sm btn-dark">
            Read More
          </a>
        </div>
      </div>
    </div>
  );
}

export default Newsitem;
