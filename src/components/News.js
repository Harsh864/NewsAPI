import React, { Component } from 'react'
import NewsItem from './NewsItem'
import PropTypes from 'prop-types'


export class News extends Component {

  // static defaultProps = {
  //   pageSize: 8,
  //   country: "in",
  //   category: "general"
  // }

  // static propsType = {
  //   pageSize: PropTypes.string,
  //   country: PropTypes.number,
  //   category: PropTypes.string,
  // }

  capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }


  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: false,
      page : 1
    }
    document.title = this.capitalizeFirstLetter(this.props.category);
  }

  async updateNews(){

    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    let parsedData = await data.json();
    this.setState({
      articles:parsedData.articles,
      totalResults:parsedData.totalResults
    })

  }


// this will run after the render() function...
// fetching the API
  async componentDidMount(){  

    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    let parsedData = await data.json();
    this.setState({
      articles:parsedData.articles,
      totalResults:parsedData.totalResults
    })

  }

  pButton = async () => {
    this.setState({page:this.state.page - 1});
    this.updateNews();
  }

  nButton = async () => {
    if (this.state.page + 1 > Math.ceil(this.state.totalResults/this.props.pageSize)) {
      
    }
    else{
      this.setState({page:this.state.page + 1});
      this.updateNews();
  }
  }

  render() {
    return (
      <div className="container my-3">
        <div className="row" style={{justifyContent:'center'}}>
          {this.state.articles.map((element) => {
            return <div className="col-md-3 mx-3" key={element.url}>
              <h5></h5>
              <NewsItem title={element.title} desc={element.description} img={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name} />
            </div>
          })}
        </div>
        <div className="d-flex justify-content-between">
        <button disabled={this.state.page <= 1} type="button" className="btn btn-primary " onClick={this.pButton}>Prev</button>
        <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResults/this.props.pageSize)} type="button" className="btn btn-primary" onClick={this.nButton}>Next</button>
        </div>
      </div>
    )
  }
}

export default News
