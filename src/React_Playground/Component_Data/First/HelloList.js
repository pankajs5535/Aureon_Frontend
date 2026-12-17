import HelloMessage from "./HelloMesssage";

function HelloList()
{
    return (
        <div>
            <HelloMessage name="Pankaj" age="36" />
            <HelloMessage name="Pankaj" age="37" />
            <HelloMessage name="Pankaj" age="38" />
        </div>

    );
}

export default HelloList;

//  Data is Sender by and HelloList and receive by HelloMesssage