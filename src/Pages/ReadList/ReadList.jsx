import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoreBook } from '../../utility/addToDB';
import Book from '../Book/Book';

const ReadList = () => {
    const [readList, setReadList] = useState([])
    const [sort,setSort] = useState("");
    const data = useLoaderData()
    // console.log(data);
    useEffect(() => {
        const storeBookData = getStoreBook();
        // console.log(storeBookData);
        const convertedStoreBook = storeBookData.map(id => parseInt(id));
        // console.log(convertedStoreBook);

        const myBookList = data.filter(book => convertedStoreBook.includes(book.bookId));
        setReadList(myBookList);

    }, [])

    const handleSort = (type)=>{
        setSort(type);
        if(type==="pages"){
            const sortedByPages = [...readList].sort((a,b)=>a.totalPages-b.totalPages);
            setReadList(sortedByPages);
            // console.log(sortedByPages)
        }
        if(type==="ratings"){
            const sortedByRatings = [...readList].sort((a,b)=>a.rating-b.rating);
            setReadList(sortedByRatings);
            // console.log(sortedByRatings)
        }
    }
    return (
        <div>
            <details className="dropdown">
                <summary className="btn m-1">Sort By</summary>
                <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    <li><a onClick={()=>handleSort("pages")}>Pages</a></li>
                    <li><a onClick={()=>handleSort("ratings")}>Ratings</a></li>
                </ul>
            </details>
            <Tabs>
                <TabList>
                    <Tab>Read Book List</Tab>
                    <Tab>My Wish List</Tab>
                </TabList>

                <TabPanel>
                    <h2>Any content 1</h2>
                    {
                        readList.map(b => <Book key={b.bookId} singleBook={b} ></Book>)
                    }
                </TabPanel>
                <TabPanel>
                    <h2>Any content 2</h2>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default ReadList;