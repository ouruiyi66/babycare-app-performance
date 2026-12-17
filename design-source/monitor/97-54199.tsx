const assetPathPrefix = "https://www.figma.com/api/mcp/asset/288a7d03-0d61-49b1-86aa-3678b39c392a";
const imgProperty1Default = `${assetPathPrefix}/870c2a6b12a17910.svg`;
const imgProperty1Default1 = `${assetPathPrefix}/85152b32f85e8be4.svg`;
const imgGroup2053140022 = `${assetPathPrefix}/9c4c6b0800d72676.svg`;
const imgEllipse2854 = `${assetPathPrefix}/ca851f7b383451a3.svg`;
const imgVector = `${assetPathPrefix}/1d01f68c2cd69c74.svg`;
const imgVector48 = `${assetPathPrefix}/95a9fd58bf5f7c39.svg`;
const imgProperty1Plan = `${assetPathPrefix}/a78786382fd3992e.svg`;
const imgImage6346725 = `${assetPathPrefix}/f76b79ce1d1c2381.png`;
const imgGroup2053139985 = `${assetPathPrefix}/b0796944ae1a4f9d.svg`;
const imgGroup2053140017 = `${assetPathPrefix}/597570b2c1d5330a.svg`;
const imgGroup2053140594 = `${assetPathPrefix}/c971be58c916f883.svg`;
const imgFrame2147224601 = `${assetPathPrefix}/f237e55fefa33223.svg`;
const imgIcon24Px = `${assetPathPrefix}/9705da71ec965656.svg`;
const img = `${assetPathPrefix}/b34d309f9fc3c90f.png`;
const imgImage6346726 = `${assetPathPrefix}/144845cade9e597a.png`;
const imgImage6346727 = `${assetPathPrefix}/bf0112c5a7f89c21.png`;
const imgImage6346728 = `${assetPathPrefix}/b1ee11d4e2cba0a2.png`;
const imgFilter = `${assetPathPrefix}/24ddf79272dd9258.svg`;
const imgGroup2053140029 = `${assetPathPrefix}/18cb1275f0bf162a.svg`;
const imgBorderStroke = `${assetPathPrefix}/3fb0e36ba3151fe8.svg`;
const imgCap = `${assetPathPrefix}/d1cfe46cf168aa26.svg`;
const imgCapacity = `${assetPathPrefix}/daed77d5a9b44a49.svg`;
const imgWifi = `${assetPathPrefix}/39b4468f4cc277fb.svg`;
const imgCellularConnection = `${assetPathPrefix}/10793e5816457670.svg`;
const imgTime = `${assetPathPrefix}/170f37847a3ebda6.svg`;
const imgFrame2116769681 = `${assetPathPrefix}/bd7e638a397e8de2.svg`;
const imgIcon20Pxicon = `${assetPathPrefix}/bb339ffdb71c0294.svg`;
const imgFrame2116768934 = `${assetPathPrefix}/16d707ed061fe006.svg`;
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

type Icon16PxArrowiconProps = {
  className?: string;
  property1?: "右";
};

function Icon16PxArrowicon({ className, property1 = "右" }: Icon16PxArrowiconProps) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="1:165">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="1:179">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[11px] relative w-[5px]">
            <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
              <img alt="" className="block max-w-none size-full" src={imgVector48} />
            </div>
          </div>
        </div>
      </div>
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

type Component1Props = {
  className?: string;
  property1?: "收起时间轴";
};

function Component1({ className, property1 = "收起时间轴" }: Component1Props) {
  return (
    <div className={className || "bg-[#f7f7f7] h-[812px] overflow-clip relative w-[375px]"} data-node-id="97:54499">
      <div className="absolute h-[299px] left-0 top-0 w-[375px]" data-node-id="97:54512" />
      <div className="absolute bg-white content-stretch flex items-center justify-between left-0 px-[20px] py-[16px] top-[299px] w-[375px]" data-node-id="97:54513" data-name="日期">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="97:54514">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="97:54515">
            <Icon20Px1 className="relative shrink-0 size-[20px]" />
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="97:54517">
              <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap" data-node-id="97:54518">
                2026/08/04
              </p>
              <Icon16PxArrowicon className="flex items-center justify-center relative shrink-0 size-[16px]" />
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[20px] items-center relative shrink-0" data-node-id="97:54521">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="97:54522" data-name="Component 5">
            <div className="relative shrink-0 size-[20px]" data-node-id="I97:54522;134:6413" data-name="Filter (筛选)">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFilter} />
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="97:54523" data-name="icon_20px/通用功能">
            <div className="relative shrink-0 size-[20px]" data-node-id="I97:54523;173:21780" data-name="Fold-up-one (向上收起)">
              <div className="-translate-x-1/2 absolute bottom-[27.5%] contents left-1/2 top-[27.5%]" data-node-id="I97:54523;499:11198">
                <div className="-translate-x-1/2 absolute bottom-[27.5%] left-1/2 top-[27.5%] w-[13px]" data-node-id="I97:54523;499:11211">
                  <div className="absolute inset-[-8.33%_-3.91%_-6.12%_-3.91%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup2053140029} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="97:54524">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[375px]" data-node-id="97:54525" data-name="顶部导航">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I97:54525;4766:142152">
            <div className="h-[44px] relative shrink-0 w-full" data-node-id="I97:54525;4766:142153" data-name="➤Status Bar">
              <div className="absolute contents right-[24px] top-[17px]" data-node-id="I97:54525;4766:142154" data-name="Battery">
                <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I97:54525;4766:142155" data-name="Border (Stroke)">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
                </div>
                <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I97:54525;4766:142156" data-name="Cap">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
                </div>
                <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I97:54525;4766:142157" data-name="Capacity">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
                </div>
              </div>
              <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I97:54525;4766:142158" data-name="Wifi">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
              </div>
              <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I97:54525;4766:142159" data-name="Cellular Connection">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
              </div>
              <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I97:54525;4766:142160" data-name="Time Style">
                <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I97:54525;4766:142161" data-name="Time">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I97:54525;4766:142162" data-name="Component 1">
              <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I97:54525;4766:142163">
                <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I97:54525;4766:142164">
                  <Icon24Px className="flex items-center justify-center relative shrink-0" />
                </div>
                <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I97:54525;4766:142166" data-name="Top标题">
                  <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I97:54525;4766:142166;3644:78076">
                    全部动态
                  </p>
                </div>
                <div className="content-stretch flex h-[24px] items-center justify-end relative shrink-0 w-[72px]" data-node-id="I97:54525;4766:142167">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[12px] text-center whitespace-nowrap" data-node-id="I97:54525;4766:142183">
                    储存管理
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white h-[211px] overflow-clip relative shrink-0 w-[375px]" data-node-id="97:54526" data-name="看护器详情卡片">
          <div className="absolute h-[211px] left-0 top-0 w-[375px]" data-node-id="I97:54526;6372:251318" data-name="看护器图片">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[217.56%] left-[-2.47%] max-w-none top-[-4.57%] w-[219.73%]" src={img} />
            </div>
          </div>
          <div className="absolute flex h-[56px] items-center justify-center left-0 top-0 w-[375px]" data-node-id="I97:54526;6390:252631">
            <div className="-scale-y-100 flex-none">
              <div className="bg-gradient-to-b from-[#00000000] h-[56px] relative to-[#00000080] w-[375px]" data-name="遮罩" />
            </div>
          </div>
          <div className="absolute bg-gradient-to-b bottom-0 from-[#00000000] h-[56px] left-0 to-[#00000080] w-[375px]" data-node-id="I97:54526;6400:257433" data-name="遮罩" />
          <div className="absolute border-[#e10042] border-[0.5px] border-solid h-[95px] left-[113px] opacity-50 top-[42px] w-[215px]" data-node-id="I97:54526;6372:251329" data-name="核心画面框" />
          <div className="absolute content-stretch flex items-center justify-center left-[274px] top-[8px] w-[89px]" data-node-id="I97:54526;6372:251322" data-name="状态信息">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I97:54526;6372:251323">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="I97:54526;6372:251324">
                <Icon16Px className="overflow-clip relative shrink-0 size-[16px]" />
                <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I97:54526;6372:251326">
                  26.7℃
                </p>
              </div>
              <Icon16Px className="overflow-clip relative shrink-0 size-[16px]" property1="wifi" />
              <Icon16Px className="relative shrink-0 size-[16px]" property1="电池" />
            </div>
          </div>
          <div className="absolute content-stretch flex gap-[4px] items-center left-[12px] top-[8px]" data-node-id="I97:54526;6372:251319" data-name="时间">
            <div className="relative shrink-0 size-[12px]" data-node-id="I97:54526;7788:101921">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769681} />
            </div>
            <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I97:54526;6372:251321">
              2026/08/04 13:07:51
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-node-id="97:54527" data-name="Home Indicator - On Light">
        <div className="-translate-x-1/2 absolute bg-[#111] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I97:54527;91:442" data-name="Rectangle" />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[368px] w-[343px]" data-node-id="97:54528">
        <div className="bg-white border border-[#e1004240] border-solid content-stretch flex h-[85px] items-center justify-between p-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="97:54529">
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="97:54530">
            <Component className="h-[53px] overflow-clip relative rounded-[16px] shrink-0 w-[94px]" />
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 whitespace-nowrap" data-node-id="97:54532">
              <p className="font-['PingFang_SC:Medium'] relative shrink-0 text-[#111] text-[14px]" data-node-id="97:54533">
                宝宝在哭闹
              </p>
              <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[#999] text-[12px]" data-node-id="97:54534">
                13:07
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="97:54535">
            <div className="flex-none rotate-90">
              <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex items-center justify-between p-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="97:54536">
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="97:54537">
            <div className="h-[53px] overflow-clip relative rounded-[16px] shrink-0 w-[94px]" data-node-id="97:54538" data-name="看护动态图">
              <div className="absolute h-[294px] left-[-251.5px] top-[-26px] w-[353px]" data-node-id="I97:54538;6400:256570" data-name="image 6346725">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[62.02%] left-[69.59%] max-w-none top-[-32.8%] w-[91.77%]" src={imgImage6346726} />
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 whitespace-nowrap" data-node-id="97:54539">
              <p className="font-['PingFang_SC:Medium'] relative shrink-0 text-[#111] text-[14px]" data-node-id="97:54540">
                靠近围栏边界
              </p>
              <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[#999] text-[12px]" data-node-id="97:54541">
                13:05
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="97:54542">
            <div className="flex-none rotate-90">
              <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex items-center justify-between p-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="97:54543">
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="97:54544">
            <div className="h-[53px] overflow-clip relative rounded-[16px] shrink-0 w-[94px]" data-node-id="97:54545">
              <div className="absolute bg-[#d9d9d9] h-[52.875px] left-0 rounded-[5.875px] top-0 w-[94px]" data-node-id="97:54546" />
              <div className="absolute h-[64px] left-[-2.91px] top-[-5.83px] w-[99.246px]" data-node-id="97:54548" data-name="image 6346725">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[275.21%] left-[-107.75%] max-w-none top-[3.65%] w-[315.51%]" src={imgImage6346727} />
                </div>
              </div>
              <div className="absolute h-[259px] left-[-156.17px] top-[-42px] w-[310px]" data-node-id="97:54549" data-name="image 6346726">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[55.9%] left-[18.85%] max-w-none top-[-12.52%] w-[62.11%]" src={imgImage6346728} />
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 whitespace-nowrap" data-node-id="97:54550">
              <p className="font-['PingFang_SC:Medium'] relative shrink-0 text-[#111] text-[14px]" data-node-id="97:54551">
                宝宝醒来了
              </p>
              <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[#999] text-[12px]" data-node-id="97:54552">
                13:01
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="97:54553">
            <div className="flex-none rotate-90">
              <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-node-id="97:54554" data-name="Home Indicator - On Light">
        <div className="-translate-x-1/2 absolute bg-[#111] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I97:54554;91:442" data-name="Rectangle" />
      </div>
      <div className="absolute bg-white content-stretch flex items-center justify-between left-0 px-[20px] py-[16px] top-[299px] w-[375px]" data-node-id="97:54921" data-name="日期">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="97:54922">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="97:54923">
            <Icon20Px1 className="relative shrink-0 size-[20px]" />
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="97:54925">
              <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap" data-node-id="97:54926">
                2026/08/04
              </p>
              <Icon16PxArrowicon className="flex items-center justify-center relative shrink-0 size-[16px]" />
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[20px] items-center relative shrink-0" data-node-id="97:54929">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="97:54930" data-name="Component 5">
            <div className="relative shrink-0 size-[20px]" data-node-id="I97:54930;134:6413" data-name="Filter (筛选)">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFilter} />
            </div>
          </div>
          <div className="relative shrink-0 size-[20px]" data-node-id="97:54931" data-name="icon_20px/通用功能">
            <div className="-translate-x-1/2 absolute contents left-1/2 top-[4px]" data-node-id="I97:54931;378:7206">
              <div className="-translate-x-1/2 absolute flex h-[12px] items-center justify-center left-1/2 top-[4px] w-[12.106px]" data-node-id="I97:54931;404:9443">
                <div className="-scale-y-100 flex-none">
                  <div className="h-[12px] relative w-[12.106px]">
                    <div className="absolute inset-[0_-6.19%_0_-6.2%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame2116768934} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bottom-[513px] content-stretch flex gap-[42px] items-center left-1/2 px-[24px] py-[12px] w-[375px]" data-node-id="97:57445" data-name="操作区">
        <Icon32Px className="relative shrink-0 size-[32px]" property1="拍照" />
        <div className="relative shrink-0 size-[32px]" data-node-id="97:57447" data-name="icon_32px/操作">
          <div className="absolute inset-[25.39%_12.41%]" data-node-id="I97:57447;499:7968">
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

export default function Component2() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="97:54199" data-name="全部动态">
      <Component1 className="absolute bg-[#f7f7f7] h-[812px] left-0 overflow-clip top-0 w-[375px]" />
    </div>
  );
}
