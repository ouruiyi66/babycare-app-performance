const assetPathPrefix = "https://www.figma.com/api/mcp/asset/f8de20fd-1796-4011-b5f0-638298cec1ee";
const imgFrame2116769685 = `${assetPathPrefix}/e563e2d02f36478b.svg`;
const imgFrame2116769687 = `${assetPathPrefix}/62a1db373ac7792a.svg`;
const imgFrame2116769688 = `${assetPathPrefix}/e2457df18057161a.svg`;
const imgFrame2116769686 = `${assetPathPrefix}/d89fa01e7d6b47e4.svg`;

export default function Component() {
  return (
    <div className="bg-white relative size-full" data-node-id="87:28389" data-name="方向控制">
      <p className="[word-break:break-word] absolute font-['PingFang_SC:Medium'] leading-[1.5] left-[39px] not-italic text-[#111] text-[14px] top-[24px] whitespace-nowrap" data-node-id="87:28390">
        向下
      </p>
      <p className="[word-break:break-word] absolute font-['PingFang_SC:Medium'] leading-[1.5] left-[280px] not-italic text-[#111] text-[14px] top-[24px] whitespace-nowrap" data-node-id="87:28391">
        向上
      </p>
      <p className="[word-break:break-word] absolute font-['PingFang_SC:Medium'] leading-[1.5] left-[39px] not-italic text-[#111] text-[14px] top-[288px] whitespace-nowrap" data-node-id="87:28392">
        向左
      </p>
      <p className="[word-break:break-word] absolute font-['PingFang_SC:Medium'] leading-[1.5] left-[280px] not-italic text-[#111] text-[14px] top-[288px] whitespace-nowrap" data-node-id="87:28393">
        向右
      </p>
      <div className="absolute left-[39px] size-[200px] top-[70px]" data-node-id="87:28394">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769685} />
      </div>
      <div className="absolute left-[280px] size-[200px] top-[70px]" data-node-id="87:28408">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769687} />
      </div>
      <div className="absolute flex items-center justify-center left-[280px] size-[200px] top-[334px]" data-node-id="87:28422">
        <div className="-rotate-90 -scale-y-100 flex-none">
          <div className="relative size-[200px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769688} />
          </div>
        </div>
      </div>
      <div className="absolute left-[39px] size-[200px] top-[334px]" data-node-id="87:28436">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769686} />
      </div>
    </div>
  );
}
