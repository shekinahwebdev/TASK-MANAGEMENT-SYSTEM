import { CrossIcon } from "lucide-react";

const CardDetails = () => {
  return (
    <div className="bg-[hsl(225,47%,17%)] w-full max-w-[500px] rounded-2xl p-5">
      <div className="flex flex-row justify-between border-b-2 pb-7">
        <p>Sharing thoughts</p>
        <CrossIcon />
      </div>

      <div className="border-b-2 flex flex-col justify-between gap-10 py-5">
        <p className="">DETAILS</p>
        <div>
          <p>
            Status: <span className="pl-20">Todo</span>
          </p>
        </div>
        <div>
          <p>
            Created: <span className="pl-20">Todo</span>
          </p>
        </div>
        <div>
          <p>
            Updated: <span className="pl-20">Todo</span>
          </p>
        </div>
      </div>
      <div className="border-b-2 flex flex-col justify-between gap-5 py-5">
        <p>DESCRIPTION</p>
        <span>
          Add share button sjsjdjfnds djdfdjs sdjfd
          jsdssssdfhgujsufshfhhujyfhgujhhdf
          sjfufjshhfjejdujryrjdjddiiskdgjgjtdndhdhhdhdhdh ksfghr jdfhg
        </span>
      </div>

      <div className="flex flex-col justify-between gap-5 py-5">
        <p>COMMENTS</p>
        <div className="relative">
          <input
            type="text"
            placeholder="Comment"
            className="w-full pl-5 pr-4 py-2 border border-[rgb(153,154,217)] rounded-lg focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default CardDetails;
