import React, { Component } from 'react'

export class NewsItem extends Component {

    render() {
        let {title,desc,img,newsUrl,author,date,source} = this.props;    
        return (
            <div>
                <div className="card">
                    <img src={img} className="card-img-top" alt="..."/>
                        <div className="card-body" >
                        <span className="badge bg-danger">{source}</span>
                            <h5 className="card-title">{title}</h5>
                            <p className="card-text">{desc}</p>
                            <p className="card-text"><small className="text-muted">{(!author)?"Unknown":author} on {new Date(date).toGMTString()}</small></p>
                            <a href={newsUrl} target="_blank" className="btn btn-primary">Read More</a>
                        </div>
                </div>
            </div>
        )
    }
}

export default NewsItem
