import { useSearchParams } from "react-router-dom";

const data = [
    {
        name: "Yulia",
        age: 18
    },
    {
        name: "Yulia",
        age: 20
    },
    {
        name: "Yulia",
        age: 34
    },
    {
        name: "Yulia",
        age: 42
    },
    {
        name: "Yulia",
        age: 50
    }
];

export default function Sample() {

    const [searchParams, setSearchParams] = useSearchParams();

    const nameParam = searchParams.get("name");
    const ageParam = searchParams.get("age");

    const filteredData = data.filter(piece => {
        const matchesName = nameParam ? piece.name === nameParam : true;
        const matchesAge = ageParam ? piece.age > Number(ageParam) : true;
        return matchesName && matchesAge;
    });

     return (
        <>
        {
            filteredData.map(piece => 
                <div>
                    <p>
                        {piece.name}
                    </p>
                    <p>
                        {piece.age}
                    </p>
                </div>
            )
        }
        <button
            onClick={(e) => {
                e.stopPropagation();
                setSearchParams({
                name: "Dania"
                });
        }}>
            Name
        </button>
        <button
            onClick={(e) => {
                e.stopPropagation();
                setSearchParams({
                age: "30"
            });
        }}>
            Age
        </button>
        </>
     );
}