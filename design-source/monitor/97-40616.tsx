const assetPathPrefix = "https://www.figma.com/api/mcp/asset/8611b2b4-f190-4855-a676-c71ce7732fd0";
const imgProperty1Default = `${assetPathPrefix}/870c2a6b12a17910.svg`;
const imgProperty1Default1 = `${assetPathPrefix}/85152b32f85e8be4.svg`;
const imgGroup2053139984 = `${assetPathPrefix}/eac3d3f7395e8379.svg`;
const imgGroup2053139985 = `${assetPathPrefix}/b0796944ae1a4f9d.svg`;
const imgGroup2053140017 = `${assetPathPrefix}/597570b2c1d5330a.svg`;
const imgGroup2053140594 = `${assetPathPrefix}/c971be58c916f883.svg`;
const imgFrame2147224601 = `${assetPathPrefix}/f237e55fefa33223.svg`;
const imgImage6346725 = `${assetPathPrefix}/f76b79ce1d1c2381.png`;
const imgEllipse2854 = `${assetPathPrefix}/ca851f7b383451a3.svg`;
const imgVector = `${assetPathPrefix}/1d01f68c2cd69c74.svg`;
const imgIcon20Px = `${assetPathPrefix}/21e23a34799f7340.svg`;
const imgGroup2053140027 = `${assetPathPrefix}/a8632767e57ae3d7.svg`;
const imgIcon24Px = `${assetPathPrefix}/9705da71ec965656.svg`;
const img = `${assetPathPrefix}/d3b36a66034059ca.png`;
const imgImage6346726 = `${assetPathPrefix}/bad975af0df0b587.png`;
const imgImage6346727 = `${assetPathPrefix}/db8d9277f5aec4a5.png`;
const imgImage6346842 = `${assetPathPrefix}/144845cade9e597a.png`;
const imgImage6346728 = `${assetPathPrefix}/bf0112c5a7f89c21.png`;
const imgImage6346729 = `${assetPathPrefix}/b1ee11d4e2cba0a2.png`;
const imgFrame2116768499 = `${assetPathPrefix}/3447d62c403d678c.png`;
const imgBabycare1 = `${assetPathPrefix}/5eb39705380c61bc.png`;
const imgBorderStroke = `${assetPathPrefix}/3fb0e36ba3151fe8.svg`;
const imgCap = `${assetPathPrefix}/d1cfe46cf168aa26.svg`;
const imgCapacity = `${assetPathPrefix}/daed77d5a9b44a49.svg`;
const imgWifi = `${assetPathPrefix}/39b4468f4cc277fb.svg`;
const imgCellularConnection = `${assetPathPrefix}/10793e5816457670.svg`;
const imgTime = `${assetPathPrefix}/170f37847a3ebda6.svg`;
const imgVector1 = `${assetPathPrefix}/cff16e0448da3112.svg`;
const imgIcon32Px = `${assetPathPrefix}/8a1d31f5660ecb79.svg`;
const imgGroup2053140022 = `${assetPathPrefix}/5f89263e58734a3d.svg`;
const imgIcon32Px1 = `${assetPathPrefix}/ca4e7a1b8f9716c2.svg`;
const imgEllipse2857 = `${assetPathPrefix}/f2b3dcc210843240.svg`;
const imgFrame2116768865 = `${assetPathPrefix}/e6cb47c5f817c20d.svg`;
const imgFrame2116768866 = `${assetPathPrefix}/4b99a0e44002864c.svg`;
const img1 = `${assetPathPrefix}/bf7dc498fd5c5031.svg`;
const imgVector84 = `${assetPathPrefix}/b108071fd95aba31.svg`;
const imgIcon24Px1 = `${assetPathPrefix}/b241b8fd9ca4e82a.svg`;
const imgTag = `${assetPathPrefix}/da6be19642b19a1b.svg`;
const imgIcon24Px2 = `${assetPathPrefix}/905fb2a63f938d9d.svg`;
const img2 = `${assetPathPrefix}/ec0a4c6c2cb8128c.svg`;
const imgIcon32Px2 = `${assetPathPrefix}/23c7b85661b9e006.svg`;
const imgFrame2116769681 = `${assetPathPrefix}/bd7e638a397e8de2.svg`;
const imgEllipse2861 = `${assetPathPrefix}/0079850c22931473.svg`;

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
  property1?: "开关" | "放大";
};

function Icon32Px({ className, property1 = "开关" }: Icon32PxProps) {
  const is = property1 === "放大";
  return (
    <div className={className || "relative size-[32px]"} id={is ? "node-68_32038" : "node-68_31981"}>
      <div className={`absolute left-0 top-0 ${is ? "contents" : "size-[32px]"}`} id={is ? "node-68_32039" : "node-68_31982"}>
        {property1 === "开关" && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053139984} />}
        {is && (
          <div className="absolute left-0 size-[32px] top-0" data-node-id="68:32040">
            <Icon20Px className="-translate-x-1/2 -translate-y-1/2 absolute h-[17.692px] left-1/2 top-[calc(50%-0.15px)] w-[20px]" />
          </div>
        )}
      </div>
    </div>
  );
}

type Icon16PxProps = {
  className?: string;
  property1?: "wifi" | "电池" | "温度";
};

function Icon16Px({ className, property1 = "温度" }: Icon16PxProps) {
  const is = property1 === "电池";
  const isWifi = property1 === "wifi";
  return (
    <div className={className || `relative size-[16px] ${is ? "" : "overflow-clip"}`} id={is ? "node-1_4774" : isWifi ? "node-1_4772" : "node-1_4767"}>
      {["温度", "电池"].includes(property1) && (
        <div className={`absolute ${is ? "h-[7px] left-px top-[4.5px] w-[14px]" : "inset-[20.31%_35.16%]"}`} id={is ? "node-1_4775" : "node-1_4768"}>
          <div className={`absolute ${is ? "inset-[-8.57%_-4.29%]" : "inset-[-12.63%_-25.26%]"}`}>
            <img alt="" className="block max-w-none size-full" src={is ? imgGroup2053140594 : imgGroup2053139985} />
          </div>
        </div>
      )}
      {isWifi && (
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-node-id="1:4773" data-name="icon_16px/WIFI信号">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[16px] top-1/2" data-node-id="I1:4773;475:19532" data-name="wifi">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-1/2 top-[calc(50%-0.2px)]" data-node-id="I1:4773;475:19533">
              <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[9.41px] left-1/2 top-[calc(50%-0.2px)] w-[12.571px]" data-node-id="I1:4773;475:19534">
                <div className="absolute inset-[-6.38%_-3.53%_0_-3.53%]">
                  <img alt="" className="block max-w-none size-full" src={imgGroup2053140017} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {is && (
        <div className="absolute h-[4px] left-[2.5px] top-[6px] w-[7.2px]" data-node-id="1:4778">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2147224601} />
        </div>
      )}
    </div>
  );
}

type ComponentProps = {
  className?: string;
  property1?: "defalt";
};

function Component({ className, property1 = "defalt" }: ComponentProps) {
  return (
    <div className={className || "h-[53px] overflow-clip relative rounded-[16px] w-[94px]"} data-node-id="1:4961">
      <div className="absolute h-[294px] left-[-251.5px] top-[-26px] w-[353px]" data-node-id="1:4962" data-name="image 6346725">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[47.44%] left-[66.87%] max-w-none top-[5.91%] w-[70.96%]" src={imgImage6346725} />
        </div>
      </div>
    </div>
  );
}

type Icon32Px1Props = {
  className?: string;
  property1?: "4K" | "声音" | "屏幕镜像" | "开关" | "放大";
};

function Icon32Px1({ className, property1 = "开关" }: Icon32Px1Props) {
  const is = property1 === "声音";
  const is1 = property1 === "放大";
  const is2 = property1 === "屏幕镜像";
  const is4K = property1 === "4K";
  const is4KOrOr = ["4K", "放大", "屏幕镜像"].includes(property1);
  return (
    <div className={className || "relative size-[32px]"} id={is2 ? "node-1_4306" : is1 ? "node-1_4302" : is4K ? "node-1_4272" : is ? "node-1_4258" : "node-1_4245"}>
      {["开关", "4K", "放大", "屏幕镜像"].includes(property1) && (
        <div className={`absolute left-0 top-0 ${is4KOrOr ? "contents" : "size-[32px]"}`} id={is2 ? "node-1_4307" : is1 ? "node-1_4303" : is4K ? "node-1_4273" : "node-1_4246"}>
          {is4KOrOr && (
            <div className="absolute left-0 size-[32px] top-0" id={is2 ? "node-1_4308" : is1 ? "node-1_4304" : "node-1_4274"}>
              {is4K && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2854} />}
              {is1 && <Icon20Px className="-translate-x-1/2 -translate-y-1/2 absolute h-[17.692px] left-1/2 top-[calc(50%-0.15px)] w-[20px]" />}
              {is2 && (
                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[17.692px] left-1/2 top-[calc(50%-0.15px)] w-[20px]" data-node-id="1:4309" data-name="icon_20px">
                  <div className="absolute inset-[0_-5%_-7.39%_0]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon20Px} />
                  </div>
                </div>
              )}
            </div>
          )}
          {property1 === "开关" && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053139984} />}
          {is4K && (
            <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[24px] top-1/2" data-node-id="1:4275" data-name="Frame">
              <div className="absolute inset-[39.58%_16.32%_37.85%_61.11%]" data-node-id="1:4276" data-name="Vector">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
              </div>
              <div className="-translate-x-1/2 absolute border-2 border-solid border-white bottom-[22.37%] left-1/2 rounded-[3.789px] top-[22.37%] w-[18px]" data-node-id="1:4277" />
              <p className="[word-break:break-word] absolute bottom-[29.17%] font-['Babycare_type_TEXT:Bold'] leading-[10px] left-[calc(50%-6px)] not-italic text-[9px] text-white top-[29.17%] whitespace-nowrap" data-node-id="1:4278">
                4K
              </p>
            </div>
          )}
        </div>
      )}
      {is && <Icon20Px className="-translate-x-1/2 -translate-y-1/2 absolute h-[17.692px] left-1/2 top-[calc(50%-0.15px)] w-[20px]" />}
    </div>
  );
}

type Icon24PxProps = {
  className?: string;
  property1?: "设置";
};

function Icon24Px({ className, property1 = "设置" }: Icon24PxProps) {
  return (
    <div className={className || "overflow-clip relative size-[24px]"} data-node-id="1:2658">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[20px] top-1/2" data-node-id="1:2659">
        <div className="absolute inset-[-2.2%_0]">
          <img alt="" className="block max-w-none size-full" src={imgGroup2053140027} />
        </div>
      </div>
    </div>
  );
}

function Icon24Px1({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1:604" data-name="icon_24px/箭头">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
    </div>
  );
}

export default function Component1() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="97:40616" data-name="看护器详情">
      <div className="absolute bg-[#f7f7f7] h-[812px] left-0 overflow-clip top-0 w-[375px]" data-node-id="97:40617" data-name="看护器详情">
        <div className="absolute content-stretch flex flex-col gap-[16px] items-center left-0 top-0 w-[375px]" data-node-id="I97:40617;95:34600">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I97:40617;95:34601">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[375px]" data-node-id="I97:40617;95:34602" data-name="顶部导航">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I97:40617;95:34602;3644:78099">
                <div className="h-[44px] relative shrink-0 w-full" data-node-id="I97:40617;95:34602;3644:78100" data-name="➤Status Bar">
                  <div className="absolute contents right-[24px] top-[17px]" data-node-id="I97:40617;95:34602;3644:78101" data-name="Battery">
                    <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I97:40617;95:34602;3644:78102" data-name="Border (Stroke)">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
                    </div>
                    <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I97:40617;95:34602;3644:78103" data-name="Cap">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
                    </div>
                    <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I97:40617;95:34602;3644:78104" data-name="Capacity">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
                    </div>
                  </div>
                  <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I97:40617;95:34602;3644:78105" data-name="Wifi">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
                  </div>
                  <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I97:40617;95:34602;3644:78106" data-name="Cellular Connection">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
                  </div>
                  <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I97:40617;95:34602;3644:78107" data-name="Time Style">
                    <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I97:40617;95:34602;3644:78108" data-name="Time">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I97:40617;95:34602;3644:78109" data-name="Component 1">
                  <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I97:40617;95:34602;3644:78110">
                    <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I97:40617;95:34602;3644:78111">
                      <Icon24Px1 className="flex items-center justify-center relative shrink-0" />
                    </div>
                    <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I97:40617;95:34602;3644:78113" data-name="Top标题">
                      <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I97:40617;95:34602;3644:78113;3644:78076">
                        智能婴儿看护器
                      </p>
                    </div>
                    <div className="content-stretch flex h-[24px] items-center justify-end relative shrink-0 w-[72px]" data-node-id="I97:40617;95:34602;3644:78114">
                      <Icon24Px className="overflow-clip relative shrink-0 size-[24px]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white h-[211px] overflow-clip relative shrink-0 w-[375px]" data-node-id="I97:40617;95:34603" data-name="看护器详情卡片">
              <div className="absolute h-[211px] left-0 top-0 w-[375px]" data-node-id="I97:40617;95:34603;6372:251318" data-name="看护器图片">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
              </div>
              <div className="absolute flex h-[56px] items-center justify-center left-0 top-0 w-[375px]" data-node-id="I97:40617;95:34603;6390:252631">
                <div className="-scale-y-100 flex-none">
                  <div className="bg-gradient-to-b from-[#00000000] h-[56px] relative to-[#00000080] w-[375px]" data-name="遮罩" />
                </div>
              </div>
              <div className="absolute bg-gradient-to-b bottom-0 from-[#00000000] h-[56px] left-0 to-[#00000080] w-[375px]" data-node-id="I97:40617;95:34603;6400:257433" data-name="遮罩" />
              <div className="absolute border-[#e10042] border-[0.5px] border-solid h-[95px] left-[113px] opacity-50 top-[42px] w-[215px]" data-node-id="I97:40617;95:34603;6372:251329" data-name="核心画面框" />
              <div className="absolute content-stretch flex items-center justify-center left-[274px] top-[8px] w-[89px]" data-node-id="I97:40617;95:34603;6372:251322" data-name="状态信息">
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I97:40617;95:34603;6372:251323">
                  <div className="content-stretch flex items-center relative shrink-0" data-node-id="I97:40617;95:34603;6372:251324">
                    <Icon16Px className="overflow-clip relative shrink-0 size-[16px]" />
                    <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I97:40617;95:34603;6372:251326">
                      26.7℃
                    </p>
                  </div>
                  <Icon16Px className="overflow-clip relative shrink-0 size-[16px]" property1="wifi" />
                  <Icon16Px className="relative shrink-0 size-[16px]" property1="电池" />
                </div>
              </div>
              <div className="-translate-x-1/2 absolute bottom-0 content-stretch flex gap-[42px] items-center left-1/2 px-[24px] py-[12px] w-[375px]" data-node-id="I97:40617;95:34603;6372:251330" data-name="操作区">
                <Icon32Px1 className="relative shrink-0 size-[32px]" />
                <Icon32Px1 className="relative shrink-0 size-[32px]" property1="声音" />
                <Icon32Px1 className="relative shrink-0 size-[32px]" property1="4K" />
                <Icon32Px1 className="relative shrink-0 size-[32px]" property1="屏幕镜像" />
                <Icon32Px1 className="relative shrink-0 size-[32px]" property1="放大" />
              </div>
              <div className="absolute content-stretch flex gap-[4px] items-center left-[12px] top-[8px]" data-node-id="I97:40617;95:34603;6372:251319" data-name="时间">
                <div className="h-[11.792px] relative shrink-0 w-[12px]" data-node-id="I97:40617;95:34603;6372:251320" data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
                </div>
                <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I97:40617;95:34603;6372:251321">
                  2026/08/04 14:00:00
                </p>
              </div>
            </div>
            <div className="bg-white content-stretch flex items-center justify-between leading-[0] p-[24px] relative rounded-bl-[12px] rounded-br-[12px] shrink-0 w-[375px]" data-node-id="I97:40617;95:34604" data-name="操控台">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I97:40617;95:34604;358:7566">
                <div className="backdrop-blur-[10px] bg-[#fafafa] col-1 h-[48px] ml-0 mt-0 relative rounded-[26px] row-1 w-[70px]" data-node-id="I97:40617;95:34604;358:7567" />
                <div className="col-1 ml-[19px] mt-[8px] relative row-1 size-[32px]" data-node-id="I97:40617;95:34604;358:7568" data-name="icon_32px/操作">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon32Px} />
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I97:40617;95:34604;358:7569">
                <div className="backdrop-blur-[10px] bg-[#fafafa] col-1 h-[48px] ml-0 mt-0 relative rounded-[26px] row-1 w-[70px]" data-node-id="I97:40617;95:34604;358:7570" />
                <div className="col-1 ml-[19px] mt-[8px] relative row-1 size-[32px]" data-node-id="I97:40617;95:34604;358:7571" data-name="icon_32px/操作">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18px] left-1/2 top-1/2 w-[20px]" data-node-id="I97:40617;95:34604;358:7571;499:7911">
                    <div className="absolute inset-[-5.56%_-5%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup2053140022} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I97:40617;95:34604;358:7572">
                <div className="backdrop-blur-[10px] bg-[#fafafa] col-1 h-[48px] ml-0 mt-0 relative rounded-[26px] row-1 w-[70px]" data-node-id="I97:40617;95:34604;358:7573" />
                <div className="col-1 ml-[19px] mt-[8px] relative row-1 size-[32px]" data-node-id="I97:40617;95:34604;358:7574" data-name="icon_32px/操作">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon32Px1} />
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="I97:40617;95:34604;358:7575">
                <div className="backdrop-blur-[10px] bg-[#fafafa] col-1 h-[48px] ml-0 mt-0 relative rounded-[26px] row-1 w-[70px]" data-node-id="I97:40617;95:34604;358:7576" />
                <div className="col-1 ml-[19px] mt-[8px] overflow-clip relative row-1 size-[32px]" data-node-id="I97:40617;95:34604;358:7577" data-name="icon_32px/操作">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%+0.14px)] top-[calc(50%+0.14px)]" data-node-id="I97:40617;95:34604;358:7577;499:8008">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%+0.14px)] size-[23px] top-[calc(50%+0.14px)]" data-node-id="I97:40617;95:34604;358:7577;51:9465">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2857} />
                    </div>
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%+0.14px)] top-[calc(50%+0.14px)]" data-node-id="I97:40617;95:34604;358:7577;4669:77472">
                      <div className="-translate-y-1/2 absolute h-[15px] left-[14.64px] top-[calc(50%+0.14px)] w-[3px]" data-node-id="I97:40617;95:34604;358:7577;51:9476">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116768865} />
                      </div>
                      <div className="-translate-x-1/2 absolute h-[3.051px] left-[calc(50%+0.14px)] top-[14.39px] w-[15.103px]" data-node-id="I97:40617;95:34604;358:7577;51:9477">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116768866} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0" data-node-id="I97:40617;95:34605">
            <div className="bg-white content-stretch flex flex-col items-center px-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="I97:40617;95:34606" data-name="卡片">
              <div className="relative rounded-[12px] shrink-0" data-node-id="I97:40617;95:34607" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I97:40617;95:34607;619:76519">
                    <div className="content-stretch flex gap-[16px] items-center relative rounded-[12px] shrink-0 w-[311px]" data-node-id="I97:40617;95:34607;622:80894" data-name="开关">
                      <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="I97:40617;95:34607;622:80894;622:80883">
                        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center min-w-px relative" data-node-id="I97:40617;95:34607;622:80894;622:80884">
                          <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I97:40617;95:34607;622:80894;622:80885">
                            隐私保护
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col h-[21px] items-start justify-center relative shrink-0 w-[46px]" data-node-id="I97:40617;95:34607;622:80894;4865:175957">
                        <div className="h-[28px] relative shrink-0 w-full" data-node-id="I97:40617;95:34607;622:80894;622:80887" data-name="开关">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
                        </div>
                      </div>
                    </div>
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I97:40617;95:34607;619:76526">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector84} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white content-stretch flex flex-col h-[170px] items-start p-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="I97:40617;95:34608">
              <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I97:40617;95:34609">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-[310.998px]" data-node-id="I97:40617;95:34610">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] w-[66.32px]" data-node-id="I97:40617;95:34611">
                    看护动态
                  </p>
                  <div className="relative shrink-0 size-[24px]" data-node-id="I97:40617;95:34612" data-name="icon_24px/箭头">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px1} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[15px] items-start relative shrink-0" data-node-id="I97:40617;95:34613">
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="I97:40617;95:34614">
                    <Component className="h-[53px] overflow-clip relative rounded-[16px] shrink-0 w-[94px]" />
                    <div className="[word-break:break-word] content-stretch flex flex-col font-['PingFang_SC:Medium'] items-start leading-[1.5] not-italic relative shrink-0 whitespace-nowrap" data-node-id="I97:40617;95:34616">
                      <p className="relative shrink-0 text-[#111] text-[12px]" data-node-id="I97:40617;95:34617">
                        宝宝在哭闹
                      </p>
                      <p className="relative shrink-0 text-[#999] text-[10px]" data-node-id="I97:40617;95:34618">
                        13:07
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="I97:40617;95:34628">
                    <div className="h-[53px] overflow-clip relative rounded-[16px] shrink-0 w-[94px]" data-node-id="I97:40617;95:34629">
                      <div className="absolute bg-[#d9d9d9] h-[52.875px] left-0 rounded-[5.875px] top-0 w-[94px]" data-node-id="I97:40617;95:34630" />
                      <div className="absolute h-[64px] left-[-2.58px] top-[-5.83px] w-[99.246px]" data-node-id="I97:40617;95:34631" data-name="image 6346725">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img alt="" className="absolute h-[272.48%] left-[-5.1%] max-w-none top-[-86.24%] w-[312.37%]" src={imgImage6346726} />
                        </div>
                      </div>
                      <div className="absolute h-[253.02px] left-[-2.58px] top-[-29.85px] w-[303.624px]" data-node-id="I97:40617;95:34632" data-name="image 6346726">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img alt="" className="absolute h-[120%] left-[-1.18%] max-w-none top-[-34.41%] w-full" src={imgImage6346727} />
                        </div>
                      </div>
                      <div className="absolute h-[175px] left-[-5.83px] top-[-118px] w-[310px]" data-node-id="I97:40617;95:34633" data-name="image 6346842">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6346842} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col font-['PingFang_SC:Medium'] items-start leading-[1.5] not-italic relative shrink-0 whitespace-nowrap" data-node-id="I97:40617;95:34634">
                      <p className="relative shrink-0 text-[#111] text-[12px]" data-node-id="I97:40617;95:34635">
                        靠近围栏边界
                      </p>
                      <p className="relative shrink-0 text-[#999] text-[10px]" data-node-id="I97:40617;95:34636">
                        13:05
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="I97:40617;95:34619">
                    <div className="h-[53px] overflow-clip relative rounded-[16px] shrink-0 w-[94px]" data-node-id="I97:40617;95:34620">
                      <div className="absolute bg-[#d9d9d9] h-[52.875px] left-0 rounded-[5.875px] top-0 w-[94px]" data-node-id="I97:40617;95:34621" />
                      <div className="absolute h-[64px] left-[-2.91px] top-[-5.83px] w-[99.246px]" data-node-id="I97:40617;95:34623" data-name="image 6346725">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img alt="" className="absolute h-[275.21%] left-[-107.75%] max-w-none top-[3.65%] w-[315.51%]" src={imgImage6346728} />
                        </div>
                      </div>
                      <div className="absolute h-[259px] left-[-156.17px] top-[-42px] w-[310px]" data-node-id="I97:40617;95:34624" data-name="image 6346726">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img alt="" className="absolute h-[55.9%] left-[18.85%] max-w-none top-[-12.52%] w-[62.11%]" src={imgImage6346729} />
                        </div>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col font-['PingFang_SC:Medium'] items-start leading-[1.5] not-italic relative shrink-0 whitespace-nowrap" data-node-id="I97:40617;95:34625">
                      <p className="relative shrink-0 text-[#111] text-[12px]" data-node-id="I97:40617;95:34626">
                        宝宝醒来了
                      </p>
                      <p className="relative shrink-0 text-[#999] text-[10px]" data-node-id="I97:40617;95:34627">
                        13:01
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[13px] items-start relative shrink-0" data-node-id="I97:40617;95:34637">
              <div className="h-[130px] relative shrink-0 w-[165px]" data-node-id="I97:40617;95:34638">
                <div className="absolute bg-white content-stretch flex flex-col h-[130px] items-start left-0 p-[16px] rounded-[24px] top-0 w-[165px]" data-node-id="I97:40617;95:34639">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0 w-full" data-node-id="I97:40617;95:34640">
                    <p className="font-['PingFang_SC:Medium'] leading-[1.5] relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I97:40617;95:34641">
                      睡眠报告
                    </p>
                    <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] relative shrink-0 text-[#999] text-[12px] w-[133px]" data-node-id="I97:40617;95:34642">
                      <p className="leading-[1.5]">宝宝昨天睡了</p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex items-center left-[16px] top-[82px]" data-node-id="I97:40617;95:34643">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[42px] not-italic relative shrink-0 text-[#111] text-[28px] tracking-[-1.12px] whitespace-nowrap" data-node-id="I97:40617;95:34644">
                    12
                  </p>
                  <div className="content-stretch flex flex-col h-[42px] items-start pb-[11px] pt-[17px] relative shrink-0" data-node-id="I97:40617;95:34645">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic opacity-30 relative shrink-0 text-[#111] text-[12px] w-full" data-node-id="I97:40617;95:34646">
                      时
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[42px] not-italic relative shrink-0 text-[#111] text-[28px] tracking-[-1.12px] whitespace-nowrap" data-node-id="I97:40617;95:34647">
                    40
                  </p>
                  <div className="content-stretch flex flex-col h-[42px] items-start pb-[11px] pt-[17px] relative shrink-0" data-node-id="I97:40617;95:34648">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic opacity-30 relative shrink-0 text-[#111] text-[12px] w-full" data-node-id="I97:40617;95:34649">
                      分
                    </p>
                  </div>
                </div>
              </div>
              <div className="h-[130px] relative shrink-0 w-[165px]" data-node-id="I97:40617;95:34650">
                <div className="absolute bg-white content-stretch flex flex-col h-[130px] items-start left-0 p-[16px] rounded-[24px] top-0 w-[165px]" data-node-id="I97:40617;95:34651">
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0" data-node-id="I97:40617;95:34652">
                    <p className="font-['PingFang_SC:Medium'] leading-[1.5] relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I97:40617;95:34653">
                      安抚音乐
                    </p>
                    <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] max-w-[133px] relative shrink-0 text-[#999] text-[12px] w-[126px]" data-node-id="I97:40617;95:34654">
                      <p className="leading-[1.5]">上次播放</p>
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] absolute font-['PingFang_SC:Medium'] leading-[1.5] left-[16px] not-italic text-[#111] text-[14px] top-[93px] whitespace-nowrap" data-node-id="I97:40617;95:34655">
                  乖宝宝快睡觉
                </p>
              </div>
            </div>
            <div className="h-[226px] relative shrink-0 w-[343px]" data-node-id="I97:40617;95:34656">
              <div className="absolute flex h-[148.98px] items-center justify-center left-[5.77px] top-[76.94px] w-[321.642px]" data-node-id="I97:40617;95:34657">
                <div className="-rotate-2 flex-none">
                  <div className="bg-gradient-to-b from-[#efddbb00] h-[138px] relative rounded-[24px] to-[#efddbb] w-[317.019px]" />
                </div>
              </div>
              <div className="absolute border border-solid border-white h-[214px] left-0 overflow-clip rounded-[24px] top-0 w-[343px]" data-node-id="I97:40617;95:34658" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 343 214' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(5.45 -11.685 28.005 11.594 -19 257.43)'><stop stop-color='rgba(244,231,206,1)' offset='0'/><stop stop-color='rgba(255,255,255,1)' offset='1'/></radialGradient></defs></svg>\")" }}>
                <div className="absolute content-stretch flex flex-col items-start left-[15px] top-[15px] w-[98px]" data-node-id="I97:40617;95:34659">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] w-full" data-node-id="I97:40617;95:34660">
                    时光相册
                  </p>
                </div>
                <div className="absolute h-[156px] left-[15px] overflow-clip rounded-[20px] top-[51px] w-[155px]" data-node-id="I97:40617;95:34661">
                  <div className="absolute contents left-[1.33px] top-[6.41px]" data-node-id="I97:40617;95:34662">
                    <div className="absolute contents left-[1.33px] top-[6.41px]" data-node-id="I97:40617;95:34663">
                      <div className="absolute flex items-center justify-center left-[1.33px] size-[128.816px] top-[6.41px]" data-node-id="I97:40617;95:34664">
                        <div className="-scale-y-100 flex-none rotate-[169.1deg]">
                          <div className="bg-white overflow-clip relative rounded-[12px] size-[110px]">
                            <div className="absolute flex h-[513.409px] items-center justify-center left-[-245.41px] top-[-248.89px] w-[883.1px]" data-node-id="I97:40617;95:34665">
                              <div className="flex-none rotate-[1.61deg]">
                                <div className="h-[489.222px] opacity-30 relative w-[869.728px]" data-name="image 6346829">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img alt="" className="absolute left-[18.01%] max-w-none size-[83.11%] top-[20.78%]" src={imgImage6346726} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="absolute flex h-[305.87px] items-center justify-center left-[-217.17px] top-[-45.29px] w-[345.992px]" data-node-id="I97:40617;95:34666">
                              <div className="-scale-y-100 flex-none rotate-[169.1deg]">
                                <div className="h-[253.02px] relative w-[303.624px]" data-name="image 6346726">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img alt="" className="absolute h-[168.73%] left-[-8.85%] max-w-none top-[-48.76%] w-[140.61%]" src={imgImage6346727} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute flex items-center justify-center left-[15px] size-[111.12px] top-[17px]" data-node-id="I97:40617;95:34667">
                        <div className="-scale-y-100 flex-none rotate-[179.41deg]">
                          <div className="bg-white overflow-clip relative rounded-[12px] size-[110px]">
                            <div className="absolute flex h-[513.409px] items-center justify-center left-[-245.41px] top-[-248.89px] w-[883.1px]" data-node-id="I97:40617;95:34668">
                              <div className="flex-none rotate-[1.61deg]">
                                <div className="h-[489.222px] opacity-50 relative w-[869.728px]" data-name="image 6346829">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img alt="" className="absolute left-[18.01%] max-w-none size-[83.11%] top-[20.78%]" src={imgImage6346726} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="absolute flex h-[351.921px] items-center justify-center left-[-147.51px] top-[-126.37px] w-[420.74px]" data-node-id="I97:40617;95:34669">
                              <div className="-scale-y-100 flex-none rotate-[179.41deg]">
                                <div className="h-[347.67px] relative w-[417.204px]" data-name="image 6346726">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img alt="" className="absolute h-[120%] left-[2.71%] max-w-none top-[-12.92%] w-full" src={imgImage6346727} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute flex items-center justify-center left-[13px] size-[134.081px] top-[13.5px]" data-node-id="I97:40617;95:34670">
                        <div className="flex-none rotate-[7.19deg]">
                          <div className="overflow-clip relative rounded-[12px] size-[120px]">
                            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[12px]">
                              <div className="absolute bg-[#f3f3f3] inset-0 rounded-[12px]" />
                              <div className="absolute inset-0 overflow-hidden rounded-[12px]">
                                <img alt="" className="absolute left-[-12.77%] max-w-none size-[117.4%] top-[-8.59%]" src={imgFrame2116768499} />
                              </div>
                            </div>
                            <div className="absolute flex h-[396.926px] items-center justify-center left-[-356.15px] top-[-232.33px] w-[691.128px]" data-node-id="I97:40617;95:34671">
                              <div className="flex-none rotate-1">
                                <div className="h-[385.038px] relative w-[684.513px]" data-name="image 6346828">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img alt="" className="absolute left-0 max-w-none size-[111.31%] top-[-18.64%]" src={imgImage6346726} />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="absolute flex h-[289.044px] items-center justify-center left-[-21.3px] top-[-64.91px] w-[332.914px]" data-node-id="I97:40617;95:34672">
                              <div className="flex-none rotate-[-7.19deg]">
                                <div className="h-[253.02px] relative w-[303.624px]" data-name="image 6346726">
                                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                    <img alt="" className="absolute h-[171.09%] left-[-48.37%] max-w-none top-[8.03%] w-[142.58%]" src={imgImage6346727} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute h-[24px] left-[33.32px] top-[9px] w-[31px]" data-node-id="I97:40617;95:34673" data-name="tag_在线">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTag} />
                      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Babycare_type_TEXT:Bold'] justify-center leading-[0] left-[15px] not-italic text-[8px] text-center text-white top-[12.5px] whitespace-nowrap" data-node-id="I97:40617;95:34675">
                        <p className="leading-[normal]">NEW</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[200.32px] top-[66px]" data-node-id="I97:40617;95:34676">
                  <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="I97:40617;95:34677">
                    <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-full" data-node-id="I97:40617;95:34678">
                      <div className="content-stretch flex gap-[3px] items-end relative shrink-0" data-node-id="I97:40617;95:34679">
                        <div className="h-[12px] relative shrink-0 w-[60px]" data-node-id="I97:40617;95:34680" data-name="Logo切图">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[11.4px] left-[calc(50%+0.09px)] top-1/2 w-[56.971px]" data-node-id="I97:40617;95:34681" data-name="Babycare纯文字 黑 1">
                            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBabycare1} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[10px] whitespace-nowrap" data-node-id="I97:40617;95:34682">
                          看护器
                        </p>
                      </div>
                      <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] min-w-full not-italic opacity-50 relative shrink-0 text-[#111] text-[12px] w-[min-content]" data-node-id="I97:40617;95:34683">
                        已陪伴宝宝成长
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex gap-[2px] items-baseline leading-[1.5] not-italic relative shrink-0 whitespace-nowrap" data-node-id="I97:40617;95:34684">
                      <p className="font-['Babycare_type_TEXT:Bold'] relative shrink-0 text-[#111] text-[28px]" data-node-id="I97:40617;95:34685">
                        3
                      </p>
                      <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[#999] text-[12px]" data-node-id="I97:40617;95:34686">
                        个月
                      </p>
                      <p className="font-['Babycare_type_TEXT:Bold'] relative shrink-0 text-[#111] text-[28px]" data-node-id="I97:40617;95:34687">
                        12
                      </p>
                      <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[#999] text-[12px]" data-node-id="I97:40617;95:34688">
                        天
                      </p>
                    </div>
                  </div>
                  <div className="backdrop-blur-[10px] bg-[#2f2f2f0d] content-stretch flex flex-col items-start px-[20px] py-[8px] relative rounded-[1000px] shrink-0" data-node-id="I97:40617;95:34689" data-name="btn">
                    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-node-id="I97:40617;95:34690">
                      <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#2f2f2f] text-[12px] whitespace-nowrap" data-node-id="I97:40617;95:34691">
                        去查看
                      </p>
                      <div className="relative shrink-0 size-[20px]" data-node-id="I97:40617;95:34692" data-name="icon_24px/箭头">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px2} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute h-[9.148px] left-[276px] top-[19px] w-[50px]" data-node-id="I97:40617;95:34693" data-name="老花">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={img2} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-node-id="I97:40617;95:34698" data-name="Home Indicator - On Light">
          <div className="-translate-x-1/2 absolute bg-[#111] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I97:40617;95:34698;91:442" data-name="Rectangle" />
        </div>
      </div>
      <div className="absolute bg-white h-[211px] left-0 overflow-clip top-[88px] w-[375px]" data-node-id="97:40995" data-name="看护器详情卡片">
        <div className="absolute h-[211px] left-0 top-0 w-[375px]" data-node-id="I97:40995;7798:137444" data-name="看护器图片">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="absolute flex h-[56px] items-center justify-center left-0 top-0 w-[375px]" data-node-id="I97:40995;7798:137445">
          <div className="-scale-y-100 flex-none">
            <div className="bg-gradient-to-b from-[#00000000] h-[56px] relative to-[#00000080] w-[375px]" data-name="遮罩" />
          </div>
        </div>
        <div className="absolute bg-gradient-to-b bottom-0 from-[#00000000] h-[56px] left-0 to-[#00000080] w-[375px]" data-node-id="I97:40995;7798:137446" data-name="遮罩" />
        <div className="absolute border-[#e10042] border-[0.5px] border-solid h-[95px] left-[113px] opacity-50 top-[42px] w-[215px]" data-node-id="I97:40995;7798:137447" data-name="核心画面框" />
        <div className="absolute content-stretch flex items-center justify-center left-[274px] top-[8px] w-[89px]" data-node-id="I97:40995;7798:137448" data-name="状态信息">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I97:40995;7798:137449">
            <div className="content-stretch flex items-center relative shrink-0" data-node-id="I97:40995;7798:137450">
              <Icon16Px className="overflow-clip relative shrink-0 size-[16px]" />
              <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I97:40995;7798:137452">
                26.7℃
              </p>
            </div>
            <Icon16Px className="overflow-clip relative shrink-0 size-[16px]" property1="wifi" />
            <Icon16Px className="relative shrink-0 size-[16px]" property1="电池" />
          </div>
        </div>
        <div className="-translate-x-1/2 absolute bottom-0 content-stretch flex gap-[42px] items-center left-1/2 px-[24px] py-[12px] w-[375px]" data-node-id="I97:40995;7798:137455" data-name="操作区">
          <div className="opacity-40 relative shrink-0 size-[32px]" data-node-id="I97:40995;7798:137456" data-name="icon_32px/看护器功能">
            <div className="absolute left-0 size-[32px] top-0" data-node-id="I97:40995;7798:137456;51:9220">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053139984} />
            </div>
          </div>
          <div className="relative shrink-0 size-[32px]" data-node-id="I97:40995;7798:137457" data-name="icon_32px/看护器功能">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon32Px2} />
          </div>
          <div className="opacity-40 relative shrink-0 size-[32px]" data-node-id="I97:40995;7798:137458" data-name="icon_32px/看护器功能">
            <div className="absolute contents left-0 top-0" data-node-id="I97:40995;7798:137458;51:9225">
              <div className="absolute left-0 size-[32px] top-0" data-node-id="I97:40995;7798:137458;51:9226">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2854} />
              </div>
              <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 overflow-clip size-[24px] top-1/2" data-node-id="I97:40995;7798:137458;51:9227" data-name="Frame">
                <div className="absolute inset-[39.58%_16.32%_37.85%_61.11%]" data-node-id="I97:40995;7798:137458;51:9228" data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
                </div>
                <div className="-translate-x-1/2 absolute border-2 border-solid border-white bottom-[22.37%] left-1/2 rounded-[3.789px] top-[22.37%] w-[18px]" data-node-id="I97:40995;7798:137458;51:9229" />
                <p className="[word-break:break-word] absolute bottom-[29.17%] font-['Babycare_type_TEXT:Bold'] leading-[10px] left-[calc(50%-6px)] not-italic text-[9px] text-white top-[29.17%] whitespace-nowrap" data-node-id="I97:40995;7798:137458;51:9230">
                  4K
                </p>
              </div>
            </div>
          </div>
          <div className="opacity-40 relative shrink-0 size-[32px]" data-node-id="I97:40995;7798:137459" data-name="icon_32px/看护器功能">
            <div className="absolute contents left-0 top-0" data-node-id="I97:40995;7798:137459;51:9260">
              <div className="absolute left-0 size-[32px] top-0" data-node-id="I97:40995;7798:137459;51:9261">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[17.692px] left-1/2 top-[calc(50%-0.15px)] w-[20px]" data-node-id="I97:40995;7798:137459;51:9266" data-name="icon_20px">
                  <div className="absolute inset-[0_-5%_-7.39%_0]">
                    <img alt="" className="block max-w-none size-full" src={imgIcon20Px} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Icon32Px className="relative shrink-0 size-[32px]" property1="放大" />
        </div>
        <div className="absolute content-stretch flex gap-[4px] items-center left-[12px] top-[8px]" data-node-id="I97:40995;7798:137461" data-name="时间">
          <div className="relative shrink-0 size-[12px]" data-node-id="I97:40995;7798:137462">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769681} />
          </div>
          <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I97:40995;7798:137464">
            2026/08/04 11:00:40
          </p>
        </div>
        <div className="-translate-x-1/2 absolute backdrop-blur-[10px] bg-[#ffffff26] border border-[#ffffff33] border-solid content-stretch flex gap-[6px] items-center justify-center left-[calc(50%+0.5px)] px-[12px] py-[4px] rounded-[26px] top-[35px]" data-node-id="I97:40995;7798:137510">
          <div className="relative shrink-0 size-[6px]" data-node-id="I97:40995;7798:137511">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2861} />
          </div>
          <div className="h-[21px] relative shrink-0 w-[60px]" data-node-id="I97:40995;7798:137514">
            <p className="[word-break:break-word] absolute font-['Babycare_type_TEXT:Semibold'] leading-[1.5] left-0 not-italic text-[14px] text-white top-0 whitespace-nowrap" data-node-id="I97:40995;7798:137512">
              00:00:00
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[red] h-[54px] left-[203px] opacity-20 top-[318px] w-[58px]" data-node-id="21:11239" />
    </div>
  );
}
