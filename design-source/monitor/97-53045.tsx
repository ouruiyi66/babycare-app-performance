const assetPathPrefix = "https://www.figma.com/api/mcp/asset/38362f2d-e9bc-4671-aa26-ace03eb5e909";
const imgEllipse18732 = `${assetPathPrefix}/476fdc999f9eb648.svg`;
const imgProperty1Default = `${assetPathPrefix}/870c2a6b12a17910.svg`;
const imgProperty1Default1 = `${assetPathPrefix}/85152b32f85e8be4.svg`;
const imgGroup2053140022 = `${assetPathPrefix}/9c4c6b0800d72676.svg`;
const imgEllipse2854 = `${assetPathPrefix}/ca851f7b383451a3.svg`;
const imgVector = `${assetPathPrefix}/1d01f68c2cd69c74.svg`;
const imgGroup = `${assetPathPrefix}/17b0630f49a70cbf.svg`;
const imgProperty1 = `${assetPathPrefix}/9fbeb12f3dcfb8a7.svg`;
const imgGroup1 = `${assetPathPrefix}/846c96474a4d50b9.svg`;
const imgImage6346725 = `${assetPathPrefix}/f76b79ce1d1c2381.png`;
const imgGroup2053139985 = `${assetPathPrefix}/b0796944ae1a4f9d.svg`;
const imgGroup2053140017 = `${assetPathPrefix}/597570b2c1d5330a.svg`;
const imgGroup2053140594 = `${assetPathPrefix}/c971be58c916f883.svg`;
const imgFrame2147224601 = `${assetPathPrefix}/f237e55fefa33223.svg`;
const imgIcon24Px = `${assetPathPrefix}/9705da71ec965656.svg`;
const imgProperty1Plan = `${assetPathPrefix}/a78786382fd3992e.svg`;
const img = `${assetPathPrefix}/b34d309f9fc3c90f.png`;
const imgImage6346726 = `${assetPathPrefix}/144845cade9e597a.png`;
const imgImage6346727 = `${assetPathPrefix}/bf0112c5a7f89c21.png`;
const imgImage6346728 = `${assetPathPrefix}/b1ee11d4e2cba0a2.png`;
const imgVector48 = `${assetPathPrefix}/2cf19c0909792482.svg`;
const imgFilter = `${assetPathPrefix}/24ddf79272dd9258.svg`;
const imgGroup2053140029 = `${assetPathPrefix}/18cb1275f0bf162a.svg`;
const imgBorderStroke = `${assetPathPrefix}/3fb0e36ba3151fe8.svg`;
const imgCap = `${assetPathPrefix}/d1cfe46cf168aa26.svg`;
const imgCapacity = `${assetPathPrefix}/daed77d5a9b44a49.svg`;
const imgWifi = `${assetPathPrefix}/39b4468f4cc277fb.svg`;
const imgCellularConnection = `${assetPathPrefix}/10793e5816457670.svg`;
const imgTime = `${assetPathPrefix}/170f37847a3ebda6.svg`;
const imgFrame2116769681 = `${assetPathPrefix}/bd7e638a397e8de2.svg`;
const imgIcon20Pxicon = `${assetPathPrefix}/2db671d79885ee0c.svg`;
const imgFrame2116768724 = `${assetPathPrefix}/29028ae5121abc28.svg`;
const imgFrame2116768728 = `${assetPathPrefix}/aa4e32d79e6edaed.svg`;
const imgVector1693 = `${assetPathPrefix}/fe37774ab7b082ae.svg`;
const imgRectangle346241780 = `${assetPathPrefix}/56c9052c8ea825be.svg`;
const imgGroup2053140023 = `${assetPathPrefix}/acf3758596a159de.svg`;
const imgVector49 = `${assetPathPrefix}/695d4ed028f98df6.svg`;
const imgEllipse18733 = `${assetPathPrefix}/50a08ae6a070ef2f.svg`;

type tabProps = {
  className?: string;
  property1?: "选中" | "未选中";
};

function tab({ className, property1 = "选中" }: tabProps) {
  const is = property1 === "未选中";
  const is1 = property1 === "选中";
  return (
    <div className={className || `relative size-[30px] ${is ? "content-stretch flex flex-col items-center justify-center py-[10px]" : ""}`} id={is ? "node-91_28572" : "node-91_28567"}>
      {is1 && (
        <>
          <div className="-translate-x-1/2 absolute bg-[#e10042] h-[30px] left-1/2 rounded-[30px] top-0 w-[42px]" data-node-id="91:28568" />
          <div className="absolute content-stretch flex flex-col items-center justify-center left-0 py-[10px] size-[30px] top-0" data-node-id="91:28569">
            <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[14px] text-center text-white w-[min-content]" data-node-id="91:28570">
              28
            </p>
            <div className="relative shrink-0 size-[3px]" data-node-id="91:28571">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse18732} />
            </div>
          </div>
        </>
      )}
      {is && (
        <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="91:28573">
          28
        </p>
      )}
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

type Icon32Px1Props = {
  className?: string;
  property1?: "暂停" | "上一首" | "下一首";
};

function Icon32Px1({ className, property1 = "上一首" }: Icon32Px1Props) {
  const is = property1 === "暂停";
  const is1 = property1 === "下一首";
  return (
    <div className={className || `relative size-[32px] ${is ? "" : "overflow-clip"}`} id={is1 ? "node-23_13444" : is ? "node-23_13425" : "node-23_13414"}>
      {["上一首", "下一首"].includes(property1) && (
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[36px] top-1/2" id={is1 ? "node-23_13451" : "node-23_13421"} data-name="Skip Back">
          <div className="-translate-y-1/2 absolute flex h-[18.919px] items-center justify-center left-[20.27%] right-[20.27%] top-[calc(50%+0.19px)]" id={is1 ? "node-23_13452" : "node-23_13422"} style={{ containerType: "size" }}>
            <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
              <div className="relative size-full" data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={is1 ? imgGroup1 : imgGroup} />
              </div>
            </div>
          </div>
        </div>
      )}
      {is && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty1} />}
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

function Icon24Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1:604" data-name="icon_24px/箭头">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
    </div>
  );
}

type Icon20Px1Props = {
  className?: string;
  property1?: "Plan (计划)";
};

function Icon20Px1({ className, property1 = "Plan (计划)" }: Icon20Px1Props) {
  return (
    <div className={className || "relative size-[20px]"} data-node-id="60:23415">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty1Plan} />
    </div>
  );
}

export default function Component1() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="97:53045" data-name="日期">
      <div className="absolute bg-[#f7f7f7] h-[812px] left-0 overflow-clip top-0 w-[375px]" data-node-id="97:53046" data-name="看护动态">
        <div className="absolute h-[299px] left-0 top-0 w-[375px]" data-node-id="I97:53046;97:45043" />
        <div className="absolute bg-white content-stretch flex items-center justify-between left-0 px-[20px] py-[16px] top-[299px] w-[375px]" data-node-id="I97:53046;97:45044" data-name="日期">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I97:53046;97:45045">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I97:53046;97:45046">
              <Icon20Px1 className="relative shrink-0 size-[20px]" />
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I97:53046;97:45048">
                <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap" data-node-id="I97:53046;97:45049">
                  2026/08/04
                </p>
                <div className="flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="I97:53046;97:45050">
                  <div className="flex-none rotate-90">
                    <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I97:53046;97:45050;573:65993">
                        <div className="-scale-y-100 flex-none">
                          <div className="h-[11px] relative w-[5px]">
                            <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                              <img alt="" className="block max-w-none size-full" src={imgVector48} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[20px] items-center relative shrink-0" data-node-id="I97:53046;97:45052">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I97:53046;97:45053" data-name="Component 5">
              <div className="relative shrink-0 size-[20px]" data-node-id="I97:53046;97:45053;134:6413" data-name="Filter (筛选)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFilter} />
              </div>
            </div>
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I97:53046;97:45054" data-name="icon_20px/通用功能">
              <div className="relative shrink-0 size-[20px]" data-node-id="I97:53046;97:45054;173:21780" data-name="Fold-up-one (向上收起)">
                <div className="-translate-x-1/2 absolute bottom-[27.5%] contents left-1/2 top-[27.5%]" data-node-id="I97:53046;97:45054;499:11198">
                  <div className="-translate-x-1/2 absolute bottom-[27.5%] left-1/2 top-[27.5%] w-[13px]" data-node-id="I97:53046;97:45054;499:11211">
                    <div className="absolute inset-[-8.33%_-3.91%_-6.12%_-3.91%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup2053140029} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="I97:53046;97:45055">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-[375px]" data-node-id="I97:53046;97:45056" data-name="顶部导航">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I97:53046;97:45056;4766:142152">
              <div className="h-[44px] relative shrink-0 w-full" data-node-id="I97:53046;97:45056;4766:142153" data-name="➤Status Bar">
                <div className="absolute contents right-[24px] top-[17px]" data-node-id="I97:53046;97:45056;4766:142154" data-name="Battery">
                  <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I97:53046;97:45056;4766:142155" data-name="Border (Stroke)">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
                  </div>
                  <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I97:53046;97:45056;4766:142156" data-name="Cap">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
                  </div>
                  <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I97:53046;97:45056;4766:142157" data-name="Capacity">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
                  </div>
                </div>
                <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I97:53046;97:45056;4766:142158" data-name="Wifi">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
                </div>
                <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I97:53046;97:45056;4766:142159" data-name="Cellular Connection">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
                </div>
                <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I97:53046;97:45056;4766:142160" data-name="Time Style">
                  <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I97:53046;97:45056;4766:142161" data-name="Time">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I97:53046;97:45056;4766:142162" data-name="Component 1">
                <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I97:53046;97:45056;4766:142163">
                  <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I97:53046;97:45056;4766:142164">
                    <Icon24Px className="flex items-center justify-center relative shrink-0" />
                  </div>
                  <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I97:53046;97:45056;4766:142166" data-name="Top标题">
                    <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I97:53046;97:45056;4766:142166;3644:78076">
                      全部动态
                    </p>
                  </div>
                  <div className="content-stretch flex h-[24px] items-center justify-end relative shrink-0 w-[72px]" data-node-id="I97:53046;97:45056;4766:142167">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[12px] text-center whitespace-nowrap" data-node-id="I97:53046;97:45056;4766:142183">
                      储存管理
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white h-[211px] overflow-clip relative shrink-0 w-[375px]" data-node-id="I97:53046;97:45057" data-name="看护器详情卡片">
            <div className="absolute h-[211px] left-0 top-0 w-[375px]" data-node-id="I97:53046;97:45057;6372:251318" data-name="看护器图片">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[217.56%] left-[-2.47%] max-w-none top-[-4.57%] w-[219.73%]" src={img} />
              </div>
            </div>
            <div className="absolute flex h-[56px] items-center justify-center left-0 top-0 w-[375px]" data-node-id="I97:53046;97:45057;6390:252631">
              <div className="-scale-y-100 flex-none">
                <div className="bg-gradient-to-b from-[#00000000] h-[56px] relative to-[#00000080] w-[375px]" data-name="遮罩" />
              </div>
            </div>
            <div className="absolute bg-gradient-to-b bottom-0 from-[#00000000] h-[56px] left-0 to-[#00000080] w-[375px]" data-node-id="I97:53046;97:45057;6400:257433" data-name="遮罩" />
            <div className="absolute border-[#e10042] border-[0.5px] border-solid h-[95px] left-[113px] opacity-50 top-[42px] w-[215px]" data-node-id="I97:53046;97:45057;6372:251329" data-name="核心画面框" />
            <div className="absolute content-stretch flex items-center justify-center left-[274px] top-[8px] w-[89px]" data-node-id="I97:53046;97:45057;6372:251322" data-name="状态信息">
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I97:53046;97:45057;6372:251323">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="I97:53046;97:45057;6372:251324">
                  <Icon16Px className="overflow-clip relative shrink-0 size-[16px]" />
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I97:53046;97:45057;6372:251326">
                    26.7℃
                  </p>
                </div>
                <Icon16Px className="overflow-clip relative shrink-0 size-[16px]" property1="wifi" />
                <Icon16Px className="relative shrink-0 size-[16px]" property1="电池" />
              </div>
            </div>
            <div className="absolute content-stretch flex gap-[4px] items-center left-[12px] top-[8px]" data-node-id="I97:53046;97:45057;6372:251319" data-name="时间">
              <div className="relative shrink-0 size-[12px]" data-node-id="I97:53046;97:45057;7788:101921">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769681} />
              </div>
              <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I97:53046;97:45057;6372:251321">
                2026/08/04 13:07:51
              </p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-node-id="I97:53046;97:45058" data-name="Home Indicator - On Light">
          <div className="-translate-x-1/2 absolute bg-[#111] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I97:53046;97:45058;91:442" data-name="Rectangle" />
        </div>
        <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[561px] w-[343px]" data-node-id="I97:53046;97:45059">
          <div className="bg-white border border-[#e1004240] border-solid content-stretch flex h-[85px] items-center justify-between p-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="I97:53046;97:45060">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="I97:53046;97:45061">
              <Component className="h-[53px] overflow-clip relative rounded-[16px] shrink-0 w-[94px]" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 whitespace-nowrap" data-node-id="I97:53046;97:45063">
                <p className="font-['PingFang_SC:Medium'] relative shrink-0 text-[#111] text-[14px]" data-node-id="I97:53046;97:45064">
                  宝宝在哭闹
                </p>
                <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[#999] text-[12px]" data-node-id="I97:53046;97:45065">
                  13:07
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="I97:53046;97:45066">
              <div className="flex-none rotate-90">
                <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex items-center justify-between p-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="I97:53046;97:45067">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="I97:53046;97:45068">
              <div className="h-[53px] overflow-clip relative rounded-[16px] shrink-0 w-[94px]" data-node-id="I97:53046;97:45069" data-name="看护动态图">
                <div className="absolute h-[294px] left-[-251.5px] top-[-26px] w-[353px]" data-node-id="I97:53046;97:45069;6400:256570" data-name="image 6346725">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-[62.02%] left-[69.59%] max-w-none top-[-32.8%] w-[91.77%]" src={imgImage6346726} />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 whitespace-nowrap" data-node-id="I97:53046;97:45070">
                <p className="font-['PingFang_SC:Medium'] relative shrink-0 text-[#111] text-[14px]" data-node-id="I97:53046;97:45071">
                  靠近围栏边界
                </p>
                <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[#999] text-[12px]" data-node-id="I97:53046;97:45072">
                  13:05
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="I97:53046;97:45073">
              <div className="flex-none rotate-90">
                <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex items-center justify-between p-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="I97:53046;97:45074">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="I97:53046;97:45075">
              <div className="h-[53px] overflow-clip relative rounded-[16px] shrink-0 w-[94px]" data-node-id="I97:53046;97:45076">
                <div className="absolute bg-[#d9d9d9] h-[52.875px] left-0 rounded-[5.875px] top-0 w-[94px]" data-node-id="I97:53046;97:45077" />
                <div className="absolute h-[64px] left-[-2.91px] top-[-5.83px] w-[99.246px]" data-node-id="I97:53046;97:45079" data-name="image 6346725">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-[275.21%] left-[-107.75%] max-w-none top-[3.65%] w-[315.51%]" src={imgImage6346727} />
                  </div>
                </div>
                <div className="absolute h-[259px] left-[-156.17px] top-[-42px] w-[310px]" data-node-id="I97:53046;97:45080" data-name="image 6346726">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-[55.9%] left-[18.85%] max-w-none top-[-12.52%] w-[62.11%]" src={imgImage6346728} />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 whitespace-nowrap" data-node-id="I97:53046;97:45081">
                <p className="font-['PingFang_SC:Medium'] relative shrink-0 text-[#111] text-[14px]" data-node-id="I97:53046;97:45082">
                  宝宝醒来了
                </p>
                <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[#999] text-[12px]" data-node-id="I97:53046;97:45083">
                  13:01
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="I97:53046;97:45084">
              <div className="flex-none rotate-90">
                <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-node-id="I97:53046;97:45085" data-name="Home Indicator - On Light">
          <div className="-translate-x-1/2 absolute bg-[#111] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I97:53046;97:45085;91:442" data-name="Rectangle" />
        </div>
        <div className="-translate-x-1/2 absolute h-[193px] left-1/2 overflow-clip rounded-bl-[24px] rounded-br-[24px] top-[352px] w-[375px]" data-node-id="I97:53046;97:45086" data-name="看护器下挂卡片">
          <div className="-translate-x-1/2 absolute h-[208px] left-1/2 overflow-clip top-[0.04px] w-[375px]" data-node-id="I97:53046;97:45086;173:20622">
            <div className="absolute contents left-0 top-0" data-node-id="I97:53046;97:45086;173:20623">
              <div className="absolute bg-white h-[193px] left-0 top-0 w-[375px]" data-node-id="I97:53046;97:45086;173:20624" />
              <div className="-translate-x-1/2 absolute h-[69px] left-1/2 top-[20px] w-[375px]" data-node-id="I97:53046;97:45086;7247:47704">
                <div className="absolute contents left-[-62px] top-[0.04px]" data-node-id="I97:53046;97:45086;173:20625">
                  <div className="absolute contents left-[-62px] top-[14.61px]" data-node-id="I97:53046;97:45086;173:20626">
                    <div className="-translate-x-1/2 absolute content-stretch flex gap-[20px] items-center left-[calc(50%+30.5px)] top-[34.61px]" data-node-id="I97:53046;97:45086;173:20627">
                      <div className="h-[16px] relative shrink-0 w-[100px]" data-node-id="I97:53046;97:45086;173:20628">
                        <div className="absolute inset-[0_-0.5%]">
                          <img alt="" className="block max-w-none size-full" src={imgFrame2116768724} />
                        </div>
                      </div>
                      <div className="h-[16px] relative shrink-0 w-[100px]" data-node-id="I97:53046;97:45086;173:20635">
                        <div className="absolute inset-[0_-0.5%]">
                          <img alt="" className="block max-w-none size-full" src={imgFrame2116768724} />
                        </div>
                      </div>
                      <div className="h-[16px] relative shrink-0 w-[100px]" data-node-id="I97:53046;97:45086;173:20641">
                        <div className="absolute inset-[0_-0.5%]">
                          <img alt="" className="block max-w-none size-full" src={imgFrame2116768724} />
                        </div>
                      </div>
                      <div className="h-[16px] relative shrink-0 w-[100px]" data-node-id="I97:53046;97:45086;173:20647">
                        <div className="absolute inset-[0_-0.5%]">
                          <img alt="" className="block max-w-none size-full" src={imgFrame2116768724} />
                        </div>
                      </div>
                      <div className="h-[16px] relative shrink-0 w-[80px]" data-node-id="I97:53046;97:45086;173:20653">
                        <div className="absolute inset-[0_-0.63%]">
                          <img alt="" className="block max-w-none size-full" src={imgFrame2116768728} />
                        </div>
                      </div>
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Babycare_type_TEXT:Semibold'] leading-[1.5] left-[-13px] not-italic text-[#999] text-[10px] text-center top-[14.61px] w-[30px]" data-node-id="I97:53046;97:45086;173:20660">
                      12:00
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Babycare_type_TEXT:Semibold'] leading-[1.5] left-[38px] not-italic text-[#999] text-[10px] text-center top-[14.96px] whitespace-nowrap" data-node-id="I97:53046;97:45086;173:20661">
                      12:30
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Babycare_type_TEXT:Semibold'] leading-[1.5] left-[158px] not-italic text-[#999] text-[10px] text-center top-[14.61px] whitespace-nowrap" data-node-id="I97:53046;97:45086;173:20662">
                      13:00
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Babycare_type_TEXT:Semibold'] leading-[1.5] left-[278px] not-italic text-[#999] text-[10px] text-center top-[14.61px] whitespace-nowrap" data-node-id="I97:53046;97:45086;173:20663">
                      13:30
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Babycare_type_TEXT:Semibold'] leading-[1.5] left-[398px] not-italic text-[#999] text-[10px] text-center top-[14.61px] whitespace-nowrap" data-node-id="I97:53046;97:45086;7247:48558">
                      14:00
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['PingFang_SC:Regular'] leading-[normal] left-[419px] not-italic text-[#999] text-[10px] text-center top-[15.11px] w-[30px]" data-node-id="I97:53046;97:45086;173:20664">
                      14:00
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['PingFang_SC:Regular'] leading-[normal] left-[519px] not-italic text-[#999] text-[10px] text-center top-[15.11px] w-[30px]" data-node-id="I97:53046;97:45086;173:20665">
                      13:30
                    </p>
                    <div className="absolute bg-[#e10042] h-[14px] left-[187.5px] opacity-15 top-[34.61px] w-[11px]" data-node-id="I97:53046;97:45086;173:20666" />
                    <div className="absolute bg-[#11111133] h-[14px] left-[128px] opacity-40 top-[34.61px] w-[23px]" data-node-id="I97:53046;97:45086;173:20667" />
                    <div className="absolute bg-[#11111133] h-[14px] left-[38px] opacity-40 top-[34.61px] w-[23px]" data-node-id="I97:53046;97:45086;7988:112273" />
                    <div className="absolute bg-[#11111133] h-[14px] left-[388px] opacity-40 top-[34.61px] w-[23px]" data-node-id="I97:53046;97:45086;173:20669" />
                  </div>
                  <div className="-translate-x-1/2 absolute h-[62px] left-[calc(50%-0.5px)] top-[7.04px] w-0" data-node-id="I97:53046;97:45086;173:20670">
                    <div className="absolute inset-[0_-0.5px]">
                      <img alt="" className="block max-w-none size-full" src={imgVector1693} />
                    </div>
                  </div>
                  <div className="absolute flex h-[8px] items-center justify-center left-[184px] top-[0.04px] w-[6px]" data-node-id="I97:53046;97:45086;173:20777">
                    <div className="-scale-y-100 flex-none">
                      <div className="h-[8px] relative w-[6px]">
                        <div className="absolute inset-[9.83%_0_0_0]">
                          <img alt="" className="block max-w-none size-full" src={imgRectangle346241780} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="-translate-x-1/2 absolute content-stretch flex gap-[48px] items-center justify-center left-[calc(50%+0.5px)] top-[113px]" data-node-id="I97:53046;97:45086;173:20671">
                <Icon32Px1 className="overflow-clip relative shrink-0 size-[32px]" />
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I97:53046;97:45086;173:20683">
                  <div className="bg-[#f7f7f7] col-1 h-[56px] ml-0 mt-0 relative rounded-[64px] row-1 w-[88px]" data-node-id="I97:53046;97:45086;314:24390" />
                  <Icon32Px1 className="col-1 ml-[28px] mt-[12px] relative row-1 size-[32px]" property1="暂停" />
                </div>
                <Icon32Px1 className="flex items-center justify-center relative shrink-0" property1="下一首" />
              </div>
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute bottom-[513px] content-stretch flex gap-[42px] items-center left-1/2 px-[24px] py-[12px] w-[375px]" data-node-id="I97:53046;97:57107" data-name="操作区">
          <Icon32Px className="relative shrink-0 size-[32px]" property1="拍照" />
          <div className="relative shrink-0 size-[32px]" data-node-id="I97:53046;97:57109" data-name="icon_32px/操作">
            <div className="absolute inset-[25.39%_12.41%]" data-node-id="I97:53046;97:57109;499:7968">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140023} />
            </div>
          </div>
          <Icon32Px className="relative shrink-0 size-[32px]" property1="x2" />
          <Icon32Px className="relative shrink-0 size-[32px]" />
          <Icon32Px className="relative shrink-0 size-[32px]" property1="放大" />
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-[#00000099] bottom-[0.03px] h-[437px] left-1/2 w-[375px]" data-node-id="97:53482" />
      <div className="-translate-x-1/2 absolute h-[331px] left-1/2 overflow-clip rounded-bl-[24px] rounded-br-[24px] top-[352px] w-[375px]" data-node-id="97:53483" data-name="看护器下挂卡片">
        <div className="absolute bg-white content-stretch flex flex-col gap-[12px] items-center left-0 pb-[20px] px-[10px] top-[0.04px] w-[375px]" data-node-id="I97:53483;173:19086">
          <div className="bg-white content-stretch flex items-center justify-between py-[12px] relative shrink-0 w-[343px]" data-node-id="I97:53483;173:19087" data-name="日期">
            <div className="flex items-center justify-center relative shrink-0" data-node-id="I97:53483;173:19088">
              <div className="-scale-y-100 flex-none rotate-180">
                <div className="bg-[#f7f7f7] overflow-clip relative rounded-[106px] size-[24px]">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[16px] top-1/2" data-node-id="I97:53483;475:16890" data-name="icon_16px/arrow&复制icon">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I97:53483;475:16890;475:19904">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="h-[11px] relative w-[5px]">
                          <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                            <img alt="" className="block max-w-none size-full" src={imgVector49} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex h-[20px] items-center justify-center relative shrink-0" data-node-id="I97:53483;173:19090">
              <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I97:53483;173:19093">
                2026/08
              </p>
            </div>
            <div className="bg-[#f7f7f7] opacity-50 overflow-clip relative rounded-[106px] shrink-0 size-[24px]" data-node-id="I97:53483;173:19094">
              <div className="absolute left-[4px] size-[16px] top-[4px]" data-node-id="I97:53483;475:16897" data-name="icon_16px/arrow&复制icon">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I97:53483;475:16897;475:19904">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="h-[11px] relative w-[5px]">
                      <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                        <img alt="" className="block max-w-none size-full" src={imgVector49} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]" data-node-id="I97:53483;173:19096">
            <div className="[word-break:break-word] content-stretch flex font-['PingFang_SC:Medium'] items-center justify-between leading-[1.5] not-italic pl-[8px] relative shrink-0 text-[#111] text-[14px] w-[335px] whitespace-nowrap" data-node-id="I97:53483;173:19097">
              <p className="relative shrink-0" data-node-id="I97:53483;173:19098">
                一
              </p>
              <p className="relative shrink-0" data-node-id="I97:53483;173:19099">
                二
              </p>
              <p className="relative shrink-0" data-node-id="I97:53483;173:19100">
                三
              </p>
              <p className="relative shrink-0" data-node-id="I97:53483;173:19101">
                四
              </p>
              <p className="relative shrink-0" data-node-id="I97:53483;173:19102">
                五
              </p>
              <p className="relative shrink-0" data-node-id="I97:53483;173:19103">
                六
              </p>
              <p className="relative shrink-0" data-node-id="I97:53483;173:19104">
                日
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="I97:53483;701:53132">
              <div className="content-stretch flex gap-[22px] items-center relative shrink-0" data-node-id="I97:53483;173:19105">
                <tab className="content-stretch flex flex-col items-center justify-center opacity-0 py-[10px] relative shrink-0 size-[30px]" property1="未选中" />
                <div className="content-stretch flex flex-col items-center justify-center opacity-0 py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7884:187203" data-name="Component 51">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7884:187203;7884:187174">
                    29
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center opacity-0 py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7884:187209" data-name="Component 52">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7884:187209;7884:187174">
                    30
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7884:187215" data-name="Component 53">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#111] text-[14px] text-center w-[min-content]" data-node-id="I97:53483;7884:187215;7884:187159">
                    1
                  </p>
                  <div className="relative shrink-0 size-[3px]" data-node-id="I97:53483;7884:187215;7884:187161">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse18733} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7884:187239" data-name="Component 54">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#111] text-[14px] text-center w-[min-content]" data-node-id="I97:53483;7884:187239;7884:187159">
                    2
                  </p>
                  <div className="relative shrink-0 size-[3px]" data-node-id="I97:53483;7884:187239;7884:187161">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse18733} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187248" data-name="Component 55">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#111] text-[14px] text-center w-[min-content]" data-node-id="I97:53483;7885:187248;7884:187159">
                    3
                  </p>
                  <div className="relative shrink-0 size-[3px]" data-node-id="I97:53483;7885:187248;7884:187161">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse18733} />
                  </div>
                </div>
                <div className="relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187257" data-name="Component 56">
                  <div className="-translate-x-1/2 absolute bg-[#e10042] h-[30px] left-1/2 rounded-[30px] top-0 w-[42px]" data-node-id="I97:53483;7885:187257;7884:187182" />
                  <div className="absolute content-stretch flex flex-col items-center justify-center left-0 py-[10px] size-[30px] top-0" data-node-id="I97:53483;7885:187257;7884:187178">
                    <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[14px] text-center text-white w-[min-content]" data-node-id="I97:53483;7885:187257;7884:187179">
                      4
                    </p>
                    <div className="relative shrink-0 size-[3px]" data-node-id="I97:53483;7885:187257;7884:187184">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse18732} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[22px] items-center relative shrink-0" data-node-id="I97:53483;7885:187266">
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187267" data-name="日期筛选tab">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187267;7884:187174">
                    5
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187268" data-name="Component 51">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187268;7884:187174">
                    6
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187269" data-name="Component 52">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187269;7884:187174">
                    7
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187270" data-name="Component 53">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187270;7884:187174">
                    8
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187271" data-name="Component 54">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187271;7884:187174">
                    9
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187272" data-name="Component 55">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187272;7884:187174">
                    10
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187273" data-name="Component 56">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187273;7884:187174">
                    11
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[22px] items-center relative shrink-0" data-node-id="I97:53483;7885:187377">
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187378" data-name="日期筛选tab">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187378;7884:187174">
                    12
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187379" data-name="Component 51">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187379;7884:187174">
                    13
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187380" data-name="Component 52">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187380;7884:187174">
                    14
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187381" data-name="Component 53">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187381;7884:187174">
                    15
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187382" data-name="Component 54">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187382;7884:187174">
                    16
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187383" data-name="Component 55">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187383;7884:187174">
                    17
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187384" data-name="Component 56">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187384;7884:187174">
                    18
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[22px] items-center relative shrink-0" data-node-id="I97:53483;7885:187539">
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187540" data-name="日期筛选tab">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187540;7884:187174">
                    19
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187541" data-name="Component 51">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187541;7884:187174">
                    20
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187542" data-name="Component 52">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187542;7884:187174">
                    21
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187543" data-name="Component 53">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187543;7884:187174">
                    22
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187544" data-name="Component 54">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187544;7884:187174">
                    23
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187545" data-name="Component 55">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187545;7884:187174">
                    24
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187546" data-name="Component 56">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187546;7884:187174">
                    25
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[22px] items-center relative shrink-0" data-node-id="I97:53483;7885:187608">
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187609" data-name="日期筛选tab">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187609;7884:187174">
                    26
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187610" data-name="Component 51">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187610;7884:187174">
                    27
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187611" data-name="Component 52">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187611;7884:187174">
                    28
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187612" data-name="Component 53">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187612;7884:187174">
                    29
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187613" data-name="Component 54">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187613;7884:187174">
                    30
                  </p>
                </div>
                <div className="content-stretch flex flex-col items-center justify-center py-[10px] relative shrink-0 size-[30px]" data-node-id="I97:53483;7885:187614" data-name="Component 55">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center w-full" data-node-id="I97:53483;7885:187614;7884:187174">
                    31
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
