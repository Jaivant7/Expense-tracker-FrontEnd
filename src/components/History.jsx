import { useState } from "react";
import ExpenseItem from "./ExpenseItem";

const History = (props) => {
    const { transactions, deleteExpense, editExpense, findHistory } = props;
    const [searchHistory, setSearchHistory] = useState("")
    const [searchResult, setSearchResult ] = useState(null)
    const handleSearchHistory = (e) => {
        setSearchHistory(e.target.value)
    }
    const handleHistory = () => {
        const result = findHistory(searchHistory);
        setSearchResult(result || null);
    }

    return (
        <div className="history">
            <h4>History</h4>
            <input type="text" placeholder="Search History" value={searchHistory} onChange={handleSearchHistory} className="historysearchbar" />
            <button onClick={handleHistory} className="historysearchbutton">Search</button>
            {searchResult ? (
                <ExpenseItem key={searchResult.id} item={searchResult} deleteExpense={deleteExpense} editExpense={editExpense} />
            ) : transactions.map((item) => {
                return <ExpenseItem key={item.id} item={item} deleteExpense={deleteExpense} editExpense={editExpense} />
            })}
        </div>
    )
}
export default History;  