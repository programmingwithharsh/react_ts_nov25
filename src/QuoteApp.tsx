import React from "react";

interface Props {
    quotes: string[];
}

interface State {
    currentIndex: number
}

class QuoteApp extends React.Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            currentIndex: 0
        }
    }

    getIndex = (): number => {
        const min: number = 0;
        const max: number = this.props.quotes.length;
        return Math.floor(Math.random() * (max - min) + min);
    }

    getNextQuote = (): void => {
        this.setState({
            currentIndex: this.getIndex()
        })
    }

    render() {
        const quoteToDisplay = this.props.quotes[this.state.currentIndex];
        return (<div>
            <h1>State and Props using Typescript</h1>
            <h2>{quoteToDisplay}</h2>
            <button onClick={this.getNextQuote}>Next Quote</button>
        </div>);
    }
}

export default QuoteApp;