import IJoinFormData from "@/interfaces/joinFormData.interface";

interface IJoinFormProps {
  values: IJoinFormData;
  onChange: <K extends keyof IJoinFormData>(
    key: K,
    value: IJoinFormData[K],
  ) => void;
}

export default function JoinForm({ values, onChange }: IJoinFormProps) {
  return (
    <div className="flex w-full">
      {/* form */}
      <div className="flex flex-col p-5 gap-y-5 w-full">
        {/* input username */}
        <div className="flex flex-col gap-2">
          <div>Username</div>
          <input
            className="flex w-full h-full border rounded-[10px] pl-5 p-2 text-lg border-gray-600"
            type="text"
            value={values.name}
            onChange={(e) => {
              onChange("name", e.target.value);
              if (e.target.value.length !== 0) {
                localStorage.setItem("name", e.target.value);
              } else {
                localStorage.removeItem("name");
              }
            }}
            placeholder="Username"
          />
        </div>

        {/* join lobby button */}
        <button className="flex justify-center items-center w-full h-full text-gray-800 bg-white hover:bg-gray-500 hover:text-white text-2xl rounded-[10px] py-2">
          Join Lobby
        </button>
      </div>
    </div>
  );
}
