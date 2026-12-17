import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import "./App.css";

interface Param {
  id: number;
  name: string;
  type: "string";
}

interface ParamValue {
  paramId: number;
  value: string;
}

interface Model {
  paramValues: ParamValue[];
  // colors?: string[];
}

interface Props {
  params: Param[];
  model: Model;
}

const ParamEditor: React.FC<Props> = ({ params, model }) => {
  const [paramValues, setParamValues] = useState<{ [key: number]: string }>(
    model.paramValues.reduce((acc, param) => {
      acc[param.paramId] = param.value;
      return acc;
    }, {} as { [key: number]: string })
  ); // { paramId: value } ->  {1: 'casual', 2: 'maxi'}

  const handleChange = (
    paramId: number,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setParamValues((prevValues) => ({
      ...prevValues,
      [paramId]: event.target.value,
    }));
  };

  const getModel = (): Model => {
    return {
      paramValues: Object.entries(paramValues).map(([paramId, value]) => ({
        paramId: Number(paramId),
        value,
      })),
    };
  };

  return (
    <div>
      <h1>Parameter editor</h1>
      <form>
        {params.map((param) => (
          <div key={param.id} className="container">
            <label htmlFor={param.name}>{param.name}</label>
            <input
              type={param.type === "string" ? "text" : "number"}
              id={param.name}
              name={param.name}
              value={paramValues[param.id] || ""}
              onChange={(e) => handleChange(param.id, e)}
            />
          </div>
        ))}
      </form>
      <button onClick={() => console.log(getModel())}>Log model</button>
    </div>
  );
};

const params: Param[] = [
  { id: 1, name: "Purpose", type: "string" },
  { id: 2, name: "Length", type: "string" },
];

const model: Model = {
  paramValues: [
    { paramId: 1, value: "casual" },
    { paramId: 2, value: "maxi" },
  ],
};

const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(<ParamEditor params={params} model={model} />);
