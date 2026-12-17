const assetPathPrefix = "https://www.figma.com/api/mcp/asset/0f13411f-a660-46d6-b8ee-8bbe8dab2960";
const imgNameHomeStatusSelected = `${assetPathPrefix}/959773c194df864a.svg`;
const imgGroup2053140050 = `${assetPathPrefix}/c43e7721303e0497.svg`;
const imgGroup2053140051 = `${assetPathPrefix}/83031dec011fd253.svg`;
const imgGroup2053140054 = `${assetPathPrefix}/e229daf79b7fdfa0.svg`;
const imgIcon16Px = `${assetPathPrefix}/65c1b1e24a1ae094.svg`;
const imgFrame2116768964 = `${assetPathPrefix}/8f5862c9ab4eabf8.svg`;
const imgFrame2116768963 = `${assetPathPrefix}/c0c415a2a7f731c5.svg`;
const imgFrame2116768965 = `${assetPathPrefix}/4a725a5b8c619f7f.svg`;
const imgFrame2116768966 = `${assetPathPrefix}/e5f75bdeab4cd2be.svg`;
const imgFrame2116768967 = `${assetPathPrefix}/3c4ca57fe40511b3.svg`;
const img = `${assetPathPrefix}/9f47090e0d65c307.png`;
const imgImage914 = `${assetPathPrefix}/c22205557d58b38c.png`;
const imgEllipse251350 = `${assetPathPrefix}/41e325339280a0c6.svg`;
const imgVector = `${assetPathPrefix}/8ef219d58afab360.svg`;
const imgProperty1Default = `${assetPathPrefix}/870c2a6b12a17910.svg`;
const imgProperty1Default1 = `${assetPathPrefix}/85152b32f85e8be4.svg`;
const imgProperty1 = `${assetPathPrefix}/683f8fd3e202269e.svg`;
const imgGroup2053140049 = `${assetPathPrefix}/d18d53a3ebc0534f.svg`;
const imgBorderStroke = `${assetPathPrefix}/d6c957aa7a6b0aab.svg`;
const imgCap = `${assetPathPrefix}/713210900cdde515.svg`;
const imgCapacity = `${assetPathPrefix}/70f42fb5a533c717.svg`;
const imgWifi = `${assetPathPrefix}/3c6d842a8c1b6d5c.svg`;
const imgCellularConnection = `${assetPathPrefix}/359106f433fd05b4.svg`;
const imgTime = `${assetPathPrefix}/e307c61c8ea9a5ed.svg`;
const imgProperty2 = `${assetPathPrefix}/24228f4a68d76e80.svg`;
const imgProperty3 = `${assetPathPrefix}/4465081b02ad0eae.svg`;
const img1 = `${assetPathPrefix}/2361488c2d1a0d9e.svg`;
const img2 = `${assetPathPrefix}/ac46f5440d0b767b.png`;
const img4 = `${assetPathPrefix}/b44008eb8ea01b55.png`;
const imgImage6346893 = `${assetPathPrefix}/130f9daa763bc2c2.png`;
const imgImage6346954 = `${assetPathPrefix}/2ccc83dc2bdaf941.png`;
const imgImage6346955 = `${assetPathPrefix}/cd6c213852caa64e.png`;
const imgBabycare1 = `${assetPathPrefix}/5eb39705380c61bc.png`;
const imgIcon20Px = `${assetPathPrefix}/56110091a057449b.svg`;
const imgFrame2116768968 = `${assetPathPrefix}/6cfcf9809cbd8389.svg`;
const imgIcon24Px = `${assetPathPrefix}/69f7aff2bf4f645a.svg`;
const img3 = `${assetPathPrefix}/7cd0b7c00ec09ed7.svg`;
const imgVector1 = `${assetPathPrefix}/e5e83f98bd5c0a86.svg`;
const imgUnion = `${assetPathPrefix}/acb2b8faf2fd2dc4.svg`;
const imgGroup2133702661 = `${assetPathPrefix}/72fd91d264647539.svg`;
const imgImage6346890 = `${assetPathPrefix}/a0e6241e2703b496.svg`;
const imgImage6346891 = `${assetPathPrefix}/bb2b89652ef2de40.svg`;
const imgImage6346892 = `${assetPathPrefix}/a3a14143ce8b3bd3.svg`;
const imgVector4470 = `${assetPathPrefix}/d821315170d67e20.svg`;
const imgVector4471 = `${assetPathPrefix}/91275829f4bf7b64.svg`;
const imgIcon24Px1 = `${assetPathPrefix}/fb92aef5d338ed15.svg`;

type ComponentProps = {
  className?: string;
  property1?: "无btn";
  propValue?: "light";
  satus?: "defalt";
};

function Component({ className, property1 = "无btn", propValue = "light", satus = "defalt" }: ComponentProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start relative w-[375px]"} data-node-id="1:111">
      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="1:112">
        <div className="h-[34px] relative shrink-0 w-full" data-node-id="1:113" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
          <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I1:113;1:726" />
        </div>
      </div>
    </div>
  );
}

type Icon24PxTabbarProps = {
  className?: string;
  name?: "场景" | "home";
  status?: "default" | "selected";
};

function Icon24PxTabbar({ className, name = "场景", status = "default" }: Icon24PxTabbarProps) {
  const isAndDefault = name === "场景" && status === "default";
  return (
    <div className={className || `relative size-[24px] ${isAndDefault ? "overflow-clip" : ""}`} id={isAndDefault ? "node-1_2955" : "node-1_2941"}>
      {name === "home" && status === "selected" && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNameHomeStatusSelected} />}
      {isAndDefault && (
        <div className="absolute h-[18.972px] left-[3.04px] top-[2.65px] w-[17.177px]" data-node-id="1:2956">
          <div className="absolute inset-[0_-4.37%_-3.95%_-0.21%]">
            <img alt="" className="block max-w-none size-full" src={imgGroup2053140050} />
          </div>
        </div>
      )}
    </div>
  );
}

type TabbarItemProps = {
  className?: string;
  property1?: "light";
  property2?: "default" | "selected";
};

function TabbarItem({ className, property1 = "light", property2 = "selected" }: TabbarItemProps) {
  const isLightAndDefault = property1 === "light" && property2 === "default";
  const isLightAndSelected = property1 === "light" && property2 === "selected";
  return (
    <div className={className || "content-stretch flex flex-col items-start relative rounded-[27px] w-[75px]"} id={isLightAndDefault ? "node-1_3033" : "node-1_3027"}>
      <div className={`content-stretch flex flex-col h-[48px] items-center justify-center relative shrink-0 w-full ${isLightAndDefault ? "rounded-[27px]" : "bg-[#2f2f2f] px-[8px] rounded-[40px]"}`} id={isLightAndDefault ? "node-1_3034" : "node-1_3028"} data-name="Tabbar_item">
        <Icon24PxTabbar className={`relative shrink-0 size-[24px] ${isLightAndDefault ? "overflow-clip" : ""}`} name={isLightAndSelected ? "home" : undefined} status={isLightAndSelected ? "selected" : undefined} />
      </div>
    </div>
  );
}

type BottomProps = {
  className?: string;
  property1?: "Default";
};

function Bottom({ className, property1 = "Default" }: BottomProps) {
  return (
    <div className={className || "h-[120px] overflow-clip relative w-[375px]"} data-node-id="1:3037">
      <div className="-translate-x-1/2 absolute bg-gradient-to-b bottom-0 from-[#f6f6f600] h-[120px] left-1/2 to-[#f6f6f6] via-[#f6f6f6] via-[20%] w-[375px]" data-node-id="1:3038" data-name="bg" />
      <div className="absolute bottom-[36px] drop-shadow-[0px_16px_15px_#0000000d] h-[62px] left-[28px] rounded-[100px] w-[319px]" data-node-id="1:3040" data-name="stroke" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex gap-px items-center left-1/2 top-[calc(50%-7px)]" data-node-id="1:3041" data-name="items">
        <TabbarItem className="content-stretch flex flex-col items-start relative rounded-[27px] shrink-0 w-[75px]" />
        <TabbarItem className="content-stretch flex flex-col items-start relative rounded-[27px] shrink-0 w-[75px]" property2="default" />
        <div className="content-stretch flex flex-col items-start relative rounded-[27px] shrink-0 w-[75px]" data-node-id="1:3044" data-name="Tabbar_item">
          <div className="content-stretch flex flex-col h-[48px] items-center justify-center relative rounded-[27px] shrink-0 w-full" data-node-id="I1:3044;5201:65953" data-name="Tabbar_item">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1:3044;5201:65954" data-name="icon_24px/Tabbar">
              <div className="absolute contents left-[1.36px] top-[1.7px]" data-node-id="I1:3044;5201:65954;1154:50531">
                <div className="absolute h-[20.915px] left-[1.36px] top-[1.7px] w-[22.354px]" data-node-id="I1:3044;5201:65954;1154:50532">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140051} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative rounded-[27px] shrink-0 w-[75px]" data-node-id="1:3045" data-name="Tabbar_item">
          <div className="content-stretch flex flex-col h-[48px] items-center justify-center relative rounded-[27px] shrink-0 w-full" data-node-id="I1:3045;5201:65953" data-name="Tabbar_item">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I1:3045;5201:65954" data-name="icon_24px/Tabbar">
              <div className="absolute h-[20.75px] left-[3.36px] top-[1.88px] w-[17.27px]" data-node-id="I1:3045;5201:65954;1154:51538">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140054} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Component className="-translate-x-1/2 absolute bottom-0 content-stretch flex flex-col items-start left-1/2 w-[375px]" />
    </div>
  );
}

function Icon16Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="1:3059" data-name="icon_16px/四角星">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16Px} />
    </div>
  );
}

type Component1Props = {
  className?: string;
  property2?: "在线" | "离线";
  propValue?: "light";
};

function Component1({ className, property2 = "在线", propValue = "light" }: Component1Props) {
  const isAndLight = property2 === "离线" && propValue === "light";
  const isAndLight1 = property2 === "在线" && propValue === "light";
  return (
    <div className={className || "content-stretch flex items-center relative"} id={isAndLight ? "node-1_4561" : "node-1_4521"}>
      <div className="h-[19px] relative shrink-0 w-[5px]" id={isAndLight ? "node-1_4562" : "node-1_4522"}>
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={isAndLight ? imgFrame2116768966 : imgFrame2116768964} />
      </div>
      <div className={`content-stretch flex gap-[2px] h-[19px] relative shrink-0 ${isAndLight ? "bg-[#f3f3f3] items-start max-w-[24px] p-[2px]" : "bg-[#93cd8f26] items-center pr-[2px] py-[4px]"}`} id={isAndLight ? "node-1_4564" : "node-1_4524"}>
        {isAndLight1 && (
          <>
            <div className="relative shrink-0 size-[6px]" data-node-id="1:4525">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116768963} />
            </div>
            <div className="content-stretch flex h-[19px] items-start py-[2px] relative shrink-0" data-node-id="1:4527">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[normal] not-italic relative shrink-0 text-[#93cd8f] text-[10px] whitespace-nowrap" data-node-id="1:4528">
                在线
              </p>
            </div>
          </>
        )}
        {isAndLight && (
          <p className="[word-break:break-word] flex-[1_0_0] font-['PingFang_SC:Medium'] leading-[normal] min-w-px not-italic relative text-[#aaa] text-[10px]" data-node-id="1:4567">
            离线
          </p>
        )}
      </div>
      <div className="flex items-center justify-center relative shrink-0" id={isAndLight ? "node-1_4568" : "node-1_4529"}>
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[19px] relative w-[5px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={isAndLight ? imgFrame2116768967 : imgFrame2116768965} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Component2({ className }: { className?: string }) {
  return (
    <div className={className || "h-[120px] relative w-[86px]"} data-node-id="1:4048" data-name="首页-产品图">
      <div className="absolute flex h-[104px] items-center justify-center left-[3px] top-[12px] w-[80px]" data-node-id="1:4050">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[104px] relative w-[80px]" data-name="猫">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[149.51%] left-[-24.29%] max-w-none top-[-25.3%] w-[145.71%]" src={img} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type Component3Props = {
  className?: string;
  property1?: "摄像头";
};

function Component3({ className, property1 = "摄像头" }: Component3Props) {
  return (
    <div className={className || "relative size-[28px]"} data-node-id="1:2528">
      <div className="absolute left-0 size-[28px] top-0" data-node-id="1:2529">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251350} />
      </div>
      <div className="absolute contents left-[3.28px] top-[-2.19px]" data-node-id="1:2530">
        <div className="absolute h-[30.041px] left-[3.28px] top-[-2.19px] w-[21.205px]" data-node-id="1:2531" data-name="image 914">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[105.89%] left-[-25.01%] max-w-none top-[0.63%] w-[150.01%]" src={imgImage914} />
          </div>
        </div>
        <div className="absolute inset-[68.4%_47.12%_24.16%_45.44%]" data-node-id="1:2535" data-name="Vector">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
        </div>
      </div>
    </div>
  );
}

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
  property1?: "声音" | "放大" | "语音" | "开关-开";
};

function Icon32Px({ className, property1 = "声音" }: Icon32PxProps) {
  const is = property1 === "声音";
  const is1 = property1 === "语音";
  const is2 = property1 === "放大";
  return (
    <div className={className || "relative size-[32px]"} id={is2 ? "node-1_4302" : is1 ? "node-1_4260" : is ? "node-1_4258" : "node-1_4251"}>
      {["语音", "放大"].includes(property1) && (
        <div className={`absolute ${is2 ? "contents left-0 top-0" : "h-[14.577px] left-[8.5px] top-[9px] w-[15px]"}`} id={is2 ? "node-1_4303" : "node-1_4261"}>
          <div className={`absolute ${is2 ? "left-0 size-[32px] top-0" : "inset-[-13.72%_-6.67%_-6.86%_-6.67%]"}`} id={is2 ? "node-1_4304" : undefined}>
            {is1 && <img alt="" className="block max-w-none size-full" src={imgGroup2053140049} />}
            {is2 && <Icon20Px className="-translate-x-1/2 -translate-y-1/2 absolute h-[17.692px] left-1/2 top-[calc(50%-0.15px)] w-[20px]" />}
          </div>
        </div>
      )}
      {property1 === "开关-开" && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty1} />}
      {is && <Icon20Px className="-translate-x-1/2 -translate-y-1/2 absolute h-[17.692px] left-1/2 top-[calc(50%-0.15px)] w-[20px]" />}
    </div>
  );
}

function Component4({ className }: { className?: string }) {
  return (
    <div className={className || "h-[88px] relative w-[375px]"} data-node-id="1:2626" data-name="顶部">
      <div className="absolute inset-[0_0_49.43%_0]" data-node-id="1:2627" data-name="➤Status Bar">
        <div className="absolute contents right-[24px] top-[17px]" data-node-id="1:2628" data-name="Battery">
          <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="1:2629" data-name="Border (Stroke)">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
          </div>
          <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="1:2630" data-name="Cap">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
          </div>
          <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="1:2631" data-name="Capacity">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
          </div>
        </div>
        <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="1:2632" data-name="Wifi">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
        </div>
        <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="1:2633" data-name="Cellular Connection">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
        </div>
        <div className="absolute bottom-1/4 left-[3.2%] overflow-clip right-[82.4%] top-[31.82%]" data-node-id="1:2634" data-name="Time Style">
          <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="1:2635" data-name="Time">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
          </div>
        </div>
      </div>
    </div>
  );
}

type Icon24PxProps = {
  className?: string;
  property1?: "通知" | "添加";
};

function Icon24Px({ className, property1 = "通知" }: Icon24PxProps) {
  const is = property1 === "添加";
  return (
    <div className={className || "relative size-[24px]"} id={is ? "node-1_2678" : "node-1_2667"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={is ? imgProperty3 : imgProperty2} />
    </div>
  );
}

function Component5({ className }: { className?: string }) {
  return (
    <div className={className || "h-[812px] relative w-[375px]"} data-node-id="1:1484" data-name="首页背景">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
    </div>
  );
}

export default function Component6() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="19:12144" data-name="1.首页">
      <Component5 className="absolute h-[812px] left-0 top-0 w-[375px]" />
      <div className="absolute content-stretch flex gap-[12px] h-[44px] items-center left-[231px] top-[64px]" data-node-id="19:12146">
        <div className="h-[44px] relative shrink-0 w-[56px]" data-node-id="19:12147" data-name="btn">
          <div className="absolute bg-[#ffffff33] inset-0 rounded-[21.6px]" data-node-id="19:12148" data-name="background" />
          <Icon24Px className="absolute left-[16px] size-[24px] top-[10px]" />
        </div>
        <div className="h-[44px] relative shrink-0 w-[56px]" data-node-id="19:12150" data-name="btn">
          <div className="absolute bg-[#ffffff33] inset-0 rounded-[21.6px]" data-node-id="19:12151" data-name="background" />
          <Icon24Px className="absolute left-[16px] size-[24px] top-[10px]" property1="添加" />
        </div>
      </div>
      <Component4 className="absolute h-[88px] left-0 top-0 w-[375px]" />
      <div className="-translate-x-1/2 absolute gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] left-1/2 top-[234px] w-[343px]" data-node-id="19:12159">
        <div className="col-1 content-stretch flex flex-col gap-[12px] items-start relative row-1 self-start shrink-0 w-[343px]" data-node-id="19:12160">
          <div className="bg-[#e9e9e9] h-[193px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="19:12161" data-name="首页看护器卡片">
            <div className="absolute h-[193px] left-0 rounded-[24px] top-0 w-[343px]" data-node-id="I19:12161;5308:67490" data-name="图片">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[24px] size-full" src={img2} />
            </div>
            <div className="absolute h-[193px] left-0 overflow-clip rounded-[24px] top-0 w-[343px]" data-node-id="I19:12161;5308:67491" data-name="遮罩">
              <div className="-translate-x-1/2 absolute bg-gradient-to-b bottom-0 from-[#00000000] h-[87px] left-1/2 to-[#0e0a0a80] to-[87.356%] w-[343px]" data-node-id="I19:12161;5308:67492" />
              <div className="-translate-x-1/2 absolute flex h-[87px] items-center justify-center left-1/2 top-0 w-[343px]" data-node-id="I19:12161;5308:67493">
                <div className="-scale-y-100 flex-none">
                  <div className="bg-gradient-to-b from-[#9a9da400] from-[7.471%] h-[87px] relative to-[#9e9c9f] to-[86.207%] w-[343px]" data-name="遮罩" />
                </div>
              </div>
            </div>
            <div className="-translate-x-1/2 absolute content-stretch flex h-[42px] items-center justify-between left-1/2 top-[139px] w-[311px]" data-node-id="I19:12161;5308:67494" data-name="btn group">
              <div className="h-[42px] relative shrink-0 w-[62px]" data-node-id="I19:12161;5308:67495" data-name="btn">
                <div className="-translate-y-1/2 absolute backdrop-blur-[5px] bg-[#ffffff26] border border-solid border-white h-[42px] left-0 rounded-[26px] top-1/2 w-[62px]" data-node-id="I19:12161;5308:67496" data-name="background" />
                <Icon32Px className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[32px] top-1/2" property1="开关-开" />
              </div>
              <div className="h-[42px] relative shrink-0 w-[62px]" data-node-id="I19:12161;5308:67498" data-name="btn">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute backdrop-blur-[5px] bg-[#ffffff26] border border-solid border-white h-[42px] left-[calc(50%-0.33px)] rounded-[26px] top-1/2 w-[62px]" data-node-id="I19:12161;5308:67499" data-name="background" />
                <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[32px] top-1/2" data-node-id="I19:12161;5308:67500" data-name="icon_32px-声音">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[17.692px] left-1/2 top-[calc(50%-0.15px)] w-[20px]" data-node-id="I19:12161;5308:67500;51:9224" data-name="icon_20px">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Px} />
                  </div>
                </div>
              </div>
              <div className="h-[42px] relative shrink-0 w-[62px]" data-node-id="I19:12161;5308:67501" data-name="btn">
                <div className="-translate-y-1/2 absolute backdrop-blur-[5px] bg-[#ffffff26] border border-solid border-white h-[42px] left-[-0.33px] rounded-[26px] top-1/2 w-[62px]" data-node-id="I19:12161;5308:67502" data-name="background" />
                <Icon32Px className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%-0.33px)] size-[32px] top-1/2" property1="语音" />
              </div>
              <div className="h-[42px] relative shrink-0 w-[62px]" data-node-id="I19:12161;5308:67504" data-name="btn">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute backdrop-blur-[5px] bg-[#ffffff26] border border-solid border-white h-[42px] left-1/2 rounded-[26px] top-1/2 w-[62px]" data-node-id="I19:12161;5308:67505" data-name="background" />
                <Icon32Px className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[32px] top-1/2" property1="放大" />
              </div>
            </div>
            <div className="absolute content-stretch flex h-[35px] items-center left-[12px] top-[12px] w-[315px]" data-node-id="I19:12161;5308:67507">
              <div className="relative shrink-0 size-[36px]" data-node-id="I19:12161;5308:67508" data-name="摄像头图片">
                <Component3 className="absolute left-[4px] size-[28px] top-[4px]" />
              </div>
              <div className="content-stretch flex h-[48px] items-center pt-[4px] relative shrink-0 w-[279px]" data-node-id="I19:12161;5308:67510">
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I19:12161;5308:67511">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-[279px]" data-node-id="I19:12161;5308:67512">
                    <p className="[word-break:break-word] font-['FZLanTingHei-DB-GBK:Regular'] leading-[normal] max-w-[227px] not-italic overflow-hidden relative shrink-0 text-[14px] text-ellipsis text-white whitespace-nowrap" data-node-id="I19:12161;5308:67513">
                      智能婴儿看护器
                    </p>
                    <div className="backdrop-blur-[6.3px] content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I19:12161;5308:67514" data-name="标签-看护器在线标签">
                      <div className="content-stretch flex gap-[2px] h-[19px] items-center pr-[2px] py-[4px] relative shrink-0" data-node-id="I19:12161;5308:67515">
                        <div className="relative shrink-0 size-[6px]" data-node-id="I19:12161;5308:67516">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116768968} />
                        </div>
                        <div className="content-stretch flex h-[19px] items-start py-[2px] relative shrink-0" data-node-id="I19:12161;5308:67518">
                          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[normal] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I19:12161;5308:67519">
                            在线
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 size-[24px]" data-node-id="I19:12161;5308:67521" data-name="icon_24px-箭头">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="19:12162">
            <div className="bg-white h-[185px] overflow-clip relative rounded-[24px] shrink-0 w-[165px]" data-node-id="19:12163" data-name="首页设备小卡">
              <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[16px] top-[20px]" data-node-id="I19:12163;5747:49453">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-node-id="I19:12163;5747:49454">
                  <p className="[word-break:break-word] font-['FZLanTingHei-DB-GBK:Regular'] leading-[normal] max-w-[133px] not-italic overflow-hidden relative shrink-0 text-[#111] text-[14px] text-ellipsis whitespace-nowrap" data-node-id="I19:12163;5747:49455">
                    AI智能玩具猫
                  </p>
                </div>
                <Component1 className="content-stretch flex items-center relative shrink-0" />
              </div>
              <Component2 className="absolute bottom-0 h-[120px] right-0 w-[86px]" />
              <div className="absolute content-stretch flex items-center left-[16px] top-[131px] w-[59px]" data-node-id="I19:12163;5747:49545">
                <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[42px] not-italic relative shrink-0 text-[#111] text-[28px] tracking-[-1.12px] whitespace-nowrap" data-node-id="I19:12163;5747:49546">
                  100
                </p>
                <div className="content-stretch flex flex-col h-[42px] items-start pb-[11px] pt-[15px] relative shrink-0" data-node-id="I19:12163;5747:49547">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Bold'] leading-[normal] not-italic opacity-30 relative shrink-0 text-[#111] text-[12px] w-full" data-node-id="I19:12163;5747:49548">
                    %
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white h-[185px] overflow-clip relative rounded-[24px] shrink-0 w-[165px]" data-node-id="19:12164" data-name="设备小卡">
              <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[16px] top-[20px]" data-node-id="I19:12164;5250:38061">
                <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-node-id="I19:12164;5308:68882">
                  <p className="[word-break:break-word] font-['FZLanTingHei-DB-GBK:Regular'] leading-[normal] not-italic overflow-hidden relative shrink-0 text-[#111] text-[14px] text-ellipsis whitespace-nowrap" data-node-id="I19:12164;5250:38062">
                    儿童安全汽座
                  </p>
                </div>
                <Component1 className="content-stretch flex items-center relative shrink-0" property2="离线" />
              </div>
              <div className="absolute bottom-0 h-[120px] right-0 w-[86px]" data-node-id="I19:12164;5250:38065" data-name="卡片产品图-汽座">
                <div className="absolute contents left-[3px] top-[19px]" data-node-id="I19:12164;5250:38065;2083:5230" data-name="座椅">
                  <div className="absolute flex h-[115.835px] items-center justify-center left-[-16.11px] top-[-4.74px] w-[120.692px]" data-node-id="I19:12164;5250:38065;2083:5232">
                    <div className="flex-none rotate-[1.92deg]">
                      <div className="h-[111.982px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[19.106px_23.744px] mask-size-[80.047px_90px] relative w-[117.009px]" style={{ maskImage: `url("${img3}")` }} data-name="汽座 2">
                        <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={img4} />
                      </div>
                    </div>
                  </div>
                  <div className="absolute flex inset-[23.99%_38.38%_72.71%_57.56%] items-center justify-center" data-node-id="I19:12164;5250:38065;2083:5233" style={{ containerType: "size" }}>
                    <div className="flex-none h-[hypot(-5.04616cqw,85.1871cqh)] rotate-10 skew-x-7 w-[hypot(94.9538cqw,14.8129cqh)]">
                      <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-46.498px_-9.793px] mask-size-[80.047px_90px] relative size-full" style={{ maskImage: `url("${img3}")` }} data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[16px] top-[120px]" data-node-id="19:12193">
        <div className="absolute h-[96.01px] left-[16px] top-[120px] w-[343px]" data-node-id="19:12195" data-name="Union">
          <div className="absolute inset-[2.92%_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgUnion} />
          </div>
        </div>
        <div className="absolute h-[96px] left-[16px] top-[120px] w-[343px]" data-node-id="19:12197">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2133702661} />
        </div>
        <div className="absolute bg-gradient-to-b from-[#ffffff66] h-[54px] left-[16px] rounded-[24px] to-[#ffffffcc] top-[162px] w-[343px]" data-node-id="19:12202" />
        <div className="absolute h-[76px] left-[16px] rounded-bl-[24px] top-[151px] w-[60px]" data-node-id="19:12203" data-name="ip-灵动卡片位置">
          <div className="absolute flex h-[18px] items-center justify-center left-0 top-[61px] w-[60px]" data-node-id="19:12204">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[18px] overflow-clip relative w-[60px]" data-name="投影">
                <div className="absolute contents left-[2.82px] top-[0.33px]" data-node-id="19:12205" data-name="投影">
                  <div className="absolute contents left-[6.68px] top-[-11.93px]" data-node-id="19:12207" data-name="Mask group">
                    <div className="absolute contents left-[6.47px] top-[-0.52px]" data-node-id="19:12209">
                      <div className="absolute h-[24.407px] left-[6.99px] mask-position-[25.954px_7.596px,_27.385px_-4.665px,_0px_6.751px] mask-size-[57.669px_15.882px,_52.373px_27.203px,_79.972px_17.656px] opacity-42 top-[-7.27px] w-[79.453px]" data-node-id="19:12211" style={{ maskImage: `url("${imgImage6346890}"), url("${imgImage6346891}"), url("${imgImage6346892}")` }} data-name="image 6346890">
                        <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgImage6346893} />
                      </div>
                    </div>
                  </div>
                  <div className="absolute h-[3.532px] left-[14.76px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-31.64px_-0.159px] mask-size-[57.669px_15.882px] opacity-70 top-[0.49px] w-[14.091px]" data-node-id="19:12212" style={{ maskImage: `url("${imgImage6346890}")` }}>
                    <div className="absolute inset-[-53.79%_-13.48%]">
                      <img alt="" className="block max-w-none size-full" src={imgVector4470} />
                    </div>
                  </div>
                  <div className="absolute h-[7.03px] left-[30.43px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-13.747px_1.741px] mask-size-[57.669px_15.882px] opacity-70 top-[-1.41px] w-[16.308px]" data-node-id="19:12213" style={{ maskImage: `url("${imgImage6346890}")` }}>
                    <div className="absolute inset-[-27.03%_-11.65%]">
                      <img alt="" className="block max-w-none size-full" src={imgVector4471} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-[69px] left-[-3px] top-[5px] w-[65px]" data-node-id="19:12214" data-name="image 6346954">
            <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgImage6346954} />
          </div>
          <div className="absolute h-[69px] left-[-3px] opacity-50 top-[5px] w-[65px]" data-node-id="19:12215" data-name="image 6346955">
            <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgImage6346955} />
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['PingFang_SC:Regular'] leading-[1.5] left-[80px] not-italic text-[#111] text-[14px] top-[178px] whitespace-nowrap" data-node-id="19:12216">
          宝宝最近夜醒变频繁，一起来找找原因～
        </p>
        <div className="absolute left-[319px] size-[24px] top-[139px]" data-node-id="19:12217" data-name="icon 24px箭头">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px1} />
        </div>
        <div className="absolute content-stretch flex gap-[4px] items-center left-[32px] top-[139px] w-[199px]" data-node-id="19:12218">
          <Icon16Px className="relative shrink-0 size-[16px]" />
          <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[11px] whitespace-nowrap" data-node-id="19:12220">
            你可能关心
          </p>
        </div>
      </div>
      <div className="absolute h-[20px] left-[20px] top-[78px] w-[100px]" data-node-id="19:12221" data-name="Logo切图">
        <div className="-translate-y-1/2 absolute h-[19px] left-0 top-1/2 w-[94.951px]" data-node-id="19:12222" data-name="Babycare纯文字 黑 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBabycare1} />
        </div>
      </div>
      <Bottom className="-translate-x-1/2 absolute bottom-0 h-[120px] left-1/2 overflow-clip w-[375px]" />
      <div className="absolute bg-[red] h-[190px] left-[9px] opacity-20 top-[237px] w-[357px]" data-node-id="19:12224" />
      <div className="absolute bg-[red] h-[91px] left-[9px] opacity-20 top-[125px] w-[357px]" data-node-id="19:12225" />
      <div className="absolute bg-[red] h-[190px] left-[9px] opacity-20 top-[439px] w-[172px]" data-node-id="19:12226" />
      <div className="absolute bg-[red] h-[190px] left-[191px] opacity-20 top-[439px] w-[172px]" data-node-id="19:12227" />
      <div className="absolute bg-[red] h-[45px] left-[123px] opacity-20 top-[723px] w-[53px]" data-node-id="19:12228" />
      <div className="absolute bg-[red] h-[45px] left-[199px] opacity-20 top-[723px] w-[53px]" data-node-id="19:12229" />
      <div className="absolute bg-[red] h-[45px] left-[275px] opacity-20 top-[723px] w-[53px]" data-node-id="19:12230" />
    </div>
  );
}
