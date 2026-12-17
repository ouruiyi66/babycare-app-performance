const assetPathPrefix = "https://www.figma.com/api/mcp/asset/3ac4addc-afa0-42be-8cfb-975ebe162074";
const imgGroup2053139985 = `${assetPathPrefix}/b0796944ae1a4f9d.svg`;
const imgGroup2053140017 = `${assetPathPrefix}/597570b2c1d5330a.svg`;
const imgGroup2053140594 = `${assetPathPrefix}/c971be58c916f883.svg`;
const imgFrame2147224601 = `${assetPathPrefix}/f237e55fefa33223.svg`;
const imgIcon24Px = `${assetPathPrefix}/9705da71ec965656.svg`;
const imgVector48 = `${assetPathPrefix}/95a9fd58bf5f7c39.svg`;
const imgProperty1Plan = `${assetPathPrefix}/a78786382fd3992e.svg`;
const imgImage6346725 = `${assetPathPrefix}/f76b79ce1d1c2381.png`;
const imgImage6346726 = `${assetPathPrefix}/144845cade9e597a.png`;
const imgImage6346727 = `${assetPathPrefix}/d3b36a66034059ca.png`;
const imgImage6346958 = `${assetPathPrefix}/b0a833313b91da14.png`;
const imgImage6346956 = `${assetPathPrefix}/39f9fd61aa9419b3.png`;
const imgIcon20Pxicon = `${assetPathPrefix}/bb339ffdb71c0294.svg`;
const imgFilter = `${assetPathPrefix}/2d496b9acaa08da4.svg`;
const imgFrame2116768934 = `${assetPathPrefix}/16d707ed061fe006.svg`;
const imgBorderStroke = `${assetPathPrefix}/3fb0e36ba3151fe8.svg`;
const imgCap = `${assetPathPrefix}/d1cfe46cf168aa26.svg`;
const imgCapacity = `${assetPathPrefix}/daed77d5a9b44a49.svg`;
const imgWifi = `${assetPathPrefix}/39b4468f4cc277fb.svg`;
const imgCellularConnection = `${assetPathPrefix}/10793e5816457670.svg`;
const imgTime = `${assetPathPrefix}/170f37847a3ebda6.svg`;
const imgFrame2116769681 = `${assetPathPrefix}/bd7e638a397e8de2.svg`;
const imgIcon16PxSelect = `${assetPathPrefix}/9ab188ee7d7a91d7.svg`;
const imgIcon16PxSelect1 = `${assetPathPrefix}/e7913c218e60bea4.svg`;
const imgIcon24Px1 = `${assetPathPrefix}/1e675e0d32f462ae.svg`;
const imgVector4388 = `${assetPathPrefix}/b19700c2795b134d.svg`;
const imgFrame2147224653 = `${assetPathPrefix}/e2a505930c3e4496.svg`;
const imgImage6346957 = `${assetPathPrefix}/bceb710053349d46.svg`;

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

type Icon20PxProps = {
  className?: string;
  property1?: "Plan (计划)";
};

function Icon20Px({ className, property1 = "Plan (计划)" }: Icon20PxProps) {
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

export default function Component3() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="91:28930" data-name="3按类型筛选">
      <div className="absolute bg-[#f7f7f7] h-[812px] left-0 overflow-clip top-0 w-[375px]" data-node-id="97:51576" data-name="全部动态">
        <div className="absolute h-[299px] left-0 top-0 w-[375px]" data-node-id="97:51589" />
        <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-node-id="97:51590" data-name="Home Indicator - On Light">
          <div className="-translate-x-1/2 absolute bg-[#111] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I97:51590;91:442" data-name="Rectangle" />
        </div>
        <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[593px] w-[343px]" data-node-id="97:51591">
          <div className="bg-white content-stretch flex h-[85px] items-center justify-between p-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="97:51592">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="97:51593">
              <Component className="h-[53px] overflow-clip relative rounded-[16px] shrink-0 w-[94px]" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 whitespace-nowrap" data-node-id="97:51595">
                <p className="font-['PingFang_SC:Medium'] relative shrink-0 text-[#111] text-[14px]" data-node-id="97:51596">
                  宝宝在哭闹
                </p>
                <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[#999] text-[12px]" data-node-id="97:51597">
                  13:07:51
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="97:51598">
              <div className="flex-none rotate-90">
                <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex items-center justify-between p-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="97:51599">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="97:51600">
              <div className="h-[53px] overflow-clip relative rounded-[16px] shrink-0 w-[94px]" data-node-id="97:51601" data-name="看护动态图">
                <div className="absolute h-[294px] left-[-251.5px] top-[-26px] w-[353px]" data-node-id="I97:51601;6400:256570" data-name="image 6346725">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-[62.02%] left-[69.59%] max-w-none top-[-32.8%] w-[91.77%]" src={imgImage6346726} />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 whitespace-nowrap" data-node-id="97:51602">
                <p className="font-['PingFang_SC:Medium'] relative shrink-0 text-[#111] text-[14px]" data-node-id="97:51603">
                  靠近围栏边界
                </p>
                <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[#999] text-[12px]" data-node-id="97:51604">
                  13:05
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="97:51605">
              <div className="flex-none rotate-90">
                <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex items-center justify-between p-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="97:51606">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-node-id="97:51607">
              <div className="h-[53px] overflow-clip relative rounded-[16px] shrink-0 w-[94px]" data-node-id="97:51608" data-name="看护动态图">
                <div className="absolute h-[294px] left-[-251.5px] top-[-26px] w-[353px]" data-node-id="I97:51608;6400:256570" data-name="image 6346725">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-[25.92%] left-[63.2%] max-w-none top-[4.5%] w-[38.36%]" src={imgImage6346727} />
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.5] not-italic relative shrink-0 whitespace-nowrap" data-node-id="97:51609">
                <p className="font-['PingFang_SC:Medium'] relative shrink-0 text-[#111] text-[14px]" data-node-id="97:51610">
                  宝宝睡了
                </p>
                <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[#999] text-[12px]" data-node-id="97:51611">
                  13:15
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center relative shrink-0 size-[24px]" data-node-id="97:51612">
              <div className="flex-none rotate-90">
                <div className="relative size-[24px]" data-name="icon_20px/设备图icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20Pxicon} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 h-[34px] left-0 w-[375px]" data-node-id="97:51613" data-name="Home Indicator - On Light">
          <div className="-translate-x-1/2 absolute bg-[#111] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I97:51613;91:442" data-name="Rectangle" />
        </div>
        <div className="-translate-x-1/2 absolute bg-[#00000099] bottom-[0.03px] h-[437px] left-1/2 w-[375px]" data-node-id="97:51614" />
        <div className="absolute bg-white content-stretch flex items-center justify-between left-0 px-[20px] py-[16px] top-[299px] w-[375px]" data-node-id="97:51615" data-name="日期">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="97:51616">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="97:51617">
              <Icon20Px className="relative shrink-0 size-[20px]" />
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="97:51619">
                <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap" data-node-id="97:51620">
                  2026/07/11
                </p>
                <Icon16PxArrowicon className="flex items-center justify-center relative shrink-0 size-[16px]" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[20px] items-center relative shrink-0" data-node-id="97:51623">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="97:51624" data-name="Component 5">
              <div className="relative shrink-0 size-[20px]" data-node-id="I97:51624;7884:166849" data-name="Filter (筛选)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFilter} />
              </div>
            </div>
            <div className="relative shrink-0 size-[20px]" data-node-id="97:51625" data-name="icon_20px/通用功能">
              <div className="-translate-x-1/2 absolute contents left-1/2 top-[4px]" data-node-id="I97:51625;378:7206">
                <div className="-translate-x-1/2 absolute flex h-[12px] items-center justify-center left-1/2 top-[4px] w-[12.106px]" data-node-id="I97:51625;404:9443">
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
        <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="97:51626">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-[375px]" data-node-id="97:51627" data-name="顶部导航">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I97:51627;4766:142152">
              <div className="h-[44px] relative shrink-0 w-full" data-node-id="I97:51627;4766:142153" data-name="➤Status Bar">
                <div className="absolute contents right-[24px] top-[17px]" data-node-id="I97:51627;4766:142154" data-name="Battery">
                  <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I97:51627;4766:142155" data-name="Border (Stroke)">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
                  </div>
                  <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I97:51627;4766:142156" data-name="Cap">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
                  </div>
                  <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I97:51627;4766:142157" data-name="Capacity">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
                  </div>
                </div>
                <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I97:51627;4766:142158" data-name="Wifi">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
                </div>
                <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I97:51627;4766:142159" data-name="Cellular Connection">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
                </div>
                <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I97:51627;4766:142160" data-name="Time Style">
                  <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I97:51627;4766:142161" data-name="Time">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I97:51627;4766:142162" data-name="Component 1">
                <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I97:51627;4766:142163">
                  <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I97:51627;4766:142164">
                    <Icon24Px className="flex items-center justify-center relative shrink-0" />
                  </div>
                  <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I97:51627;4766:142166" data-name="Top标题">
                    <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I97:51627;4766:142166;3644:78076">
                      全部动态
                    </p>
                  </div>
                  <div className="content-stretch flex h-[24px] items-center justify-end relative shrink-0 w-[72px]" data-node-id="I97:51627;4766:142167">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[12px] text-center whitespace-nowrap" data-node-id="I97:51627;4766:142183">
                      储存管理
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white h-[211px] overflow-clip relative shrink-0 w-[375px]" data-node-id="97:51628" data-name="看护器详情卡片">
            <div className="absolute h-[211px] left-0 top-0 w-[375px]" data-node-id="I97:51628;6372:251318" data-name="看护器图片">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6346727} />
            </div>
            <div className="absolute flex h-[56px] items-center justify-center left-0 top-0 w-[375px]" data-node-id="I97:51628;6390:252631">
              <div className="-scale-y-100 flex-none">
                <div className="bg-gradient-to-b from-[#00000000] h-[56px] relative to-[#00000080] w-[375px]" data-name="遮罩" />
              </div>
            </div>
            <div className="absolute bg-gradient-to-b bottom-0 from-[#00000000] h-[56px] left-0 to-[#00000080] w-[375px]" data-node-id="I97:51628;6400:257433" data-name="遮罩" />
            <div className="absolute border-[#e10042] border-[0.5px] border-solid h-[95px] left-[113px] opacity-50 top-[42px] w-[215px]" data-node-id="I97:51628;6372:251329" data-name="核心画面框" />
            <div className="absolute content-stretch flex items-center justify-center left-[274px] top-[8px] w-[89px]" data-node-id="I97:51628;6372:251322" data-name="状态信息">
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="I97:51628;6372:251323">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="I97:51628;6372:251324">
                  <Icon16Px className="overflow-clip relative shrink-0 size-[16px]" />
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I97:51628;6372:251326">
                    26.7℃
                  </p>
                </div>
                <Icon16Px className="overflow-clip relative shrink-0 size-[16px]" property1="wifi" />
                <Icon16Px className="relative shrink-0 size-[16px]" property1="电池" />
              </div>
            </div>
            <div className="absolute content-stretch flex gap-[4px] items-center left-[12px] top-[8px]" data-node-id="I97:51628;6372:251319" data-name="时间">
              <div className="relative shrink-0 size-[12px]" data-node-id="I97:51628;7788:101921">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769681} />
              </div>
              <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I97:51628;6372:251321">
                2026/08/04 11:00:40
              </p>
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute h-[339px] left-1/2 overflow-clip rounded-bl-[16px] rounded-br-[16px] top-[352px] w-[375px]" data-node-id="97:51629" data-name="看护器下挂卡片">
          <div className="absolute bg-white content-stretch flex flex-col gap-[12px] items-start left-0 px-[16px] py-[24px] rounded-bl-[24px] rounded-br-[24px] top-[0.04px] w-[375px]" data-node-id="I97:51629;7884:173534" data-name="卡片">
            <div className="h-[33px] relative shrink-0 w-full" data-node-id="I97:51629;7884:173535">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I97:51629;7884:173536" data-name="选项">
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I97:51629;7884:173536;4646:73420">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I97:51629;7884:173536;4646:73421">
                      全部动态
                    </p>
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="I97:51629;7884:173536;4646:73445" data-name="icon_16px/select">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[33px] relative shrink-0 w-full" data-node-id="I97:51629;7884:185711">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I97:51629;7884:185712" data-name="选项">
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I97:51629;7884:185712;4646:73420">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I97:51629;7884:185712;4646:73421">
                      宝宝哭声
                    </p>
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="I97:51629;7884:185712;4646:73445" data-name="icon_16px/select">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect1} />
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[33px] relative shrink-0 w-full" data-node-id="I97:51629;7884:185732">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I97:51629;7884:185733" data-name="选项">
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I97:51629;7884:185733;4646:73420">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I97:51629;7884:185733;4646:73421">
                      检测到趴睡
                    </p>
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="I97:51629;7884:185733;4646:73445" data-name="icon_16px/select">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect1} />
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[33px] relative shrink-0 w-full" data-node-id="I97:51629;7884:173538">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I97:51629;7884:173539" data-name="选项">
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I97:51629;7884:173539;4646:73420">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I97:51629;7884:173539;4646:73421">
                      面部可能被遮挡
                    </p>
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="I97:51629;7884:173539;4646:73445" data-name="icon_16px/select">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[33px] relative shrink-0 w-full" data-node-id="I97:51629;7884:173541">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I97:51629;7884:173542" data-name="选项">
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I97:51629;7884:173542;4646:73420">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I97:51629;7884:173542;4646:73421">
                      靠近围栏边界
                    </p>
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="I97:51629;7884:173542;4646:73445" data-name="icon_16px/select">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[33px] relative shrink-0 w-full" data-node-id="I97:51629;7884:173544">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
                <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I97:51629;7884:173545" data-name="选项">
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I97:51629;7884:173545;4646:73420">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I97:51629;7884:173545;4646:73421">
                      睡眠检测
                    </p>
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="I97:51629;7884:173545;4646:73445" data-name="icon_16px/select">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
                  </div>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full" data-node-id="I97:51629;7884:173547" data-name="选项">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I97:51629;7884:173547;4646:73420">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I97:51629;7884:173547;4646:73421">
                    离开围栏
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="I97:51629;7884:173547;4646:73445" data-name="icon_16px/select">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute contents left-0 top-0" data-node-id="97:51406">
        <div className="absolute bg-black h-[812px] left-0 opacity-60 top-0 w-[375px]" data-node-id="91:28985" />
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['PingFang_SC:Regular'] leading-[1.5] left-[187px] not-italic opacity-80 text-[14px] text-center text-white top-[747px] w-[120px]" data-node-id="91:28986">
          跳过引导
        </p>
        <div className="absolute h-[268px] left-0 top-[219px] w-[375px]" data-node-id="91:28987" data-name="引导3">
          <div className="absolute backdrop-blur-[5px] bg-[#ffffff4d] border border-solid border-white content-stretch flex gap-[4px] items-center left-[129px] pl-[28px] pr-[20px] py-[12px] rounded-[26px] top-[161px] w-[120px]" data-node-id="91:28988">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="I91:28988;314:24440">
              下一步
            </p>
            <div className="relative shrink-0 size-[24px]" data-node-id="I91:28988;499:12421" data-name="icon_24px/箭头">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px1} />
            </div>
          </div>
          <div className="absolute h-[94px] left-[69px] top-[47px] w-[186px]" data-node-id="91:28989">
            <div className="absolute h-[18px] left-[2px] top-[73px] w-[182px]" data-node-id="91:28990">
              <div className="absolute inset-[-10.69%_-0.3%_-11.11%_-0.11%]">
                <img alt="" className="block max-w-none size-full" src={imgVector4388} />
              </div>
            </div>
            <div className="absolute flex h-[21.409px] items-center justify-center left-[59.84px] top-[3.8px] w-[22.319px]" data-node-id="91:28991">
              <div className="flex-none rotate-[-40.9deg]">
                <div className="h-[11px] relative w-[20px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2147224653} />
                </div>
              </div>
            </div>
            <div className="-translate-x-full [word-break:break-word] absolute font-['FZLanTingHei-B-GBK:Regular'] leading-[0] left-[180px] not-italic text-[20px] text-right text-white top-[17px] whitespace-nowrap" data-node-id="91:28994">
              <p className="leading-[1.5] mb-0">按类型筛选</p>
              <p className="leading-[1.5]">快速找到想看的动态</p>
            </div>
          </div>
          <div className="absolute contents left-[278px] top-[80px]" data-node-id="91:28995" data-name="Mask group">
            <div className="absolute h-[812px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[278px_299px] mask-size-[54px_54px] top-[-219px] w-[375px]" data-node-id="91:28997" style={{ maskImage: `url("${imgImage6346957}")` }} data-name="image 6346957">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6346958} />
            </div>
          </div>
          <div className="absolute flex items-center justify-center left-[234px] size-[185.499px] top-[73px]" data-node-id="91:28998">
            <div className="flex-none rotate-[25.67deg]">
              <div className="relative size-[139px]" data-name="image 6346956">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage6346956} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
