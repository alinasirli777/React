import { useEffect, useState } from "react";

export interface PostProps {
    id: number;
    title: string;
    body: string;
    userId: number;
}

export default function Main() {

    // let count = 1;

    const [count, setCount] = useState(0);
    const [name, setName] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    // if (name.length > 0) {
    //     setIsOpen(true);
    // } else {
    //     setIsOpen(false);
    // }

    useEffect(() => {
        if (name.length > 0) {
            setTimeout(() => {
                setIsOpen(true);
            }, 10);
        } else {
            setTimeout(() => {
                setIsOpen(false);
            }, 10);
        }
    }, [name]);



    const increment = () => {
        // your code here...
        setCount(currentCount => currentCount + 1);
    }

    const decrement = () => {
        // your code here...
        if (count > 0) {
            setCount(currentCount => currentCount - 1);
        } else {
            alert("Count cannot be less than 0");
            setCount(0);
        }
    }

    console.log(count);

    const [posts, setPosts] = useState<PostProps[]>([]);

    useEffect(()=>{

        const fetchPost = async () => {
            const response = await fetch("https://jsonplaceholder.typicode.com/posts")
            const data = await response.json()
            setPosts(data)
        }
        fetchPost()
    }, [])


    console.log(posts);

    if (!posts){
        return <div>Loading...</div>
    }




    return (
        <div>
            <div>
                <button onClick={increment}>+</button>
                {/* 0, 1, 2, 3, 4, 5 */}
                <span>{count}</span>

                <button onClick={decrement}>-</button>
            </div>

            <div>

                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    placeholder="Enter your name" />
                {
                    name && (
                        <h1 style={{
                            color: "red",
                            border: "1px solid red",
                            padding: "10px",
                            borderRadius: "5px",
                            width: "100px",
                            textAlign: "center"
                        }}>
                            Hello {name}
                        </h1>
                    )
                }
                {
                    isOpen && (
                        <button onClick={() => setName("")}>Open</button>
                    )
                }

            </div>

            <div>
                {
                    posts.map((post) => (
                        <div key={post.id}>
                            <h1>{post.title}</h1>
                            <p>{post.body}</p>
                        </div>
                    ))
                }
            </div>


        </div>
    )
}

