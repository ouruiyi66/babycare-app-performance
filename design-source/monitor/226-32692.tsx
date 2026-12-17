const assetPathPrefix = "https://www.figma.com/api/mcp/asset/cf770da8-06c8-46ca-9c50-11b190306cc7";
const imgProperty1Default = `${assetPathPrefix}/870c2a6b12a17910.svg`;
const imgProperty1Default1 = `${assetPathPrefix}/85152b32f85e8be4.svg`;
const imgGroup2053140022 = `${assetPathPrefix}/9c4c6b0800d72676.svg`;
const imgEllipse2854 = `${assetPathPrefix}/ca851f7b383451a3.svg`;
const imgVector = `${assetPathPrefix}/1d01f68c2cd69c74.svg`;
const imgGroup2053140023 = `${assetPathPrefix}/acf3758596a159de.svg`;

type Icon20PxProps = {
  className?: string;
  property1?: "Default";
};

function Icon20Px({ className, property1 = "Default" }: Icon20PxProps) {
  const isDefault = property1 === "Default";
  return (
    <div className={className || "h-[17.692px] relative w-[20px]"} id={isDefault ? "node-1_4238" : "node-1_4231"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={isDefault ? imgProperty1Default1 : imgProperty1Default} />
    </div>
  );
}

type Icon32PxProps = {
  className?: string;
  property1?: "声音" | "放大" | "拍照" | "x2";
};

function Icon32Px({ className, property1 = "声音" }: Icon32PxProps) {
  const is = property1 === "放大";
  const is1 = property1 === "拍照";
  const isX2 = property1 === "x2";
  return (
    <div className={className || "relative size-[32px]"} id={isX2 ? "node-97_56677" : is1 ? "node-97_56672" : is ? "node-97_56658" : "node-97_56614"}>
      {["放大", "拍照", "x2"].includes(property1) && (
        <div className={`absolute ${is1 ? "-translate-x-1/2 -translate-y-1/2 h-[16.204px] left-1/2 top-[calc(50%-0.5px)] w-[18px]" : "contents left-0 top-0"}`} id={isX2 ? "node-97_56678" : is1 ? "node-97_56673" : "node-97_56659"}>
          <div className={`absolute ${is1 ? "inset-[-6.17%_-11.11%_-12.34%_-11.11%]" : "left-0 size-[32px] top-0"}`} id={isX2 ? "node-97_56679" : is ? "node-97_56660" : undefined}>
            {["拍照", "x2"].includes(property1) && <img alt="" className={`block max-w-none size-full ${isX2 ? "absolute inset-0" : ""}`} src={isX2 ? imgEllipse2854 : imgGroup2053140022} />}
            {is && <Icon20Px className="-translate-x-1/2 -translate-y-1/2 absolute h-[17.692px] left-1/2 top-[calc(50%-0.15px)] w-[20px]" />}
          </div>
          {isX2 && (
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[24px] top-1/2" data-node-id="97:56680" data-name="Frame">
              <div className="absolute inset-[39.58%_16.32%_37.85%_61.11%]" data-node-id="97:56681" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
              </div>
              <div className="-translate-x-1/2 absolute border-2 border-solid border-white bottom-[22.37%] left-1/2 rounded-[3.789px] top-[22.37%] w-[18px]" data-node-id="97:56682" />
              <p className="[word-break:break-word] absolute bottom-[29.17%] font-['Babycare_type_TEXT:Bold'] leading-[10px] left-[calc(50%-5.5px)] not-italic text-[9px] text-white top-[29.17%] whitespace-nowrap" data-node-id="97:56683">
                x2
              </p>
            </div>
          )}
        </div>
      )}
      {property1 === "声音" && <Icon20Px className="-translate-x-1/2 -translate-y-1/2 absolute h-[17.692px] left-1/2 top-[calc(50%-0.15px)] w-[20px]" />}
    </div>
  );
}

export default function Component() {
  return (
    <div className="relative size-full" data-node-id="226:32692" data-name="看护器详情">
      <div className="-translate-x-1/2 absolute bottom-[513px] content-stretch flex gap-[42px] items-center left-1/2 px-[24px] py-[12px] w-[375px]" data-node-id="226:32694" data-name="操作区">
        <Icon32Px className="relative shrink-0 size-[32px]" property1="拍照" />
        <div className="relative shrink-0 size-[32px]" data-node-id="226:32696" data-name="icon_32px/操作">
          <div className="absolute inset-[25.39%_12.41%]" data-node-id="I226:32696;499:7968">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140023} />
          </div>
        </div>
        <Icon32Px className="relative shrink-0 size-[32px]" property1="x2" />
        <Icon32Px className="relative shrink-0 size-[32px]" />
        <Icon32Px className="relative shrink-0 size-[32px]" property1="放大" />
      </div>
    </div>
  );
}
