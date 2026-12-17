const assetPathPrefix = "https://www.figma.com/api/mcp/asset/423c0ea4-6b4d-449c-b7a9-d758c9140286";
const imgProperty1 = `${assetPathPrefix}/4d7af.svg`;
const imgProperty2 = `${assetPathPrefix}/7c483.svg`;
const imgProperty3 = `${assetPathPrefix}/b1a6a.svg`;
const imgGroup2053139955 = `${assetPathPrefix}/38795.svg`;
const imgProperty4 = `${assetPathPrefix}/efbcc.svg`;
const img = `${assetPathPrefix}/97e11.png`;
const imgEllipse251265 = `${assetPathPrefix}/10132.svg`;
const imgEllipse251267 = `${assetPathPrefix}/dda77.svg`;
const imgImage6346868 = `${assetPathPrefix}/0955c.png`;
const imgVector48 = `${assetPathPrefix}/c469a.svg`;
const imgIcon28Px = `${assetPathPrefix}/de5ce.svg`;
const imgIcon28Px1 = `${assetPathPrefix}/bde59.svg`;
const imgVector = `${assetPathPrefix}/68467.svg`;
const imgVector1 = `${assetPathPrefix}/f423a.svg`;
const imgComponent54 = `${assetPathPrefix}/e579c.svg`;
const imgGroup2053139643 = `${assetPathPrefix}/fed01.svg`;
const imgPolygon6 = `${assetPathPrefix}/52bf7.svg`;
const imgLine54 = `${assetPathPrefix}/ed519.svg`;
const imgSubtract = `${assetPathPrefix}/4a10d.svg`;
const imgSubtract1 = `${assetPathPrefix}/04b8d.svg`;
const imgSubtract2 = `${assetPathPrefix}/dbb46.svg`;
const imgBorderStroke = `${assetPathPrefix}/ba828.svg`;
const imgCap = `${assetPathPrefix}/6d167.svg`;
const imgCapacity = `${assetPathPrefix}/f24bd.svg`;
const imgWifi = `${assetPathPrefix}/de0b5.svg`;
const imgCellularConnection = `${assetPathPrefix}/5849d.svg`;
const imgTime = `${assetPathPrefix}/23058.svg`;
const imgIcon24Px = `${assetPathPrefix}/17597.svg`;

type Icon28PxProps = {
  className?: string;
  property1?: "开心" | "难过" | "生气" | "害怕" | "默认";
};

function Icon28Px({ className, property1 = "开心" }: Icon28PxProps) {
  const is = property1 === "害怕";
  const is1 = property1 === "默认";
  const is2 = property1 === "难过";
  const is3 = property1 === "生气";
  return (
    <div className={className || `relative size-[28px] ${is ? "overflow-clip" : ""}`} id={is3 ? "node-32_1690" : is ? "node-32_1677" : is2 ? "node-32_1671" : is1 ? "node-32_1659" : "node-32_1653"}>
      {["开心", "默认", "难过", "生气"].includes(property1) && <img alt="" className="absolute block inset-0 max-w-none size-full" src={is3 ? imgProperty4 : is2 ? imgProperty3 : is1 ? imgProperty2 : imgProperty1} />}
      {is && (
        <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[19.575px] left-[calc(50%+0.02px)] top-[calc(50%+0.01px)] w-[19.5px]" data-node-id="32:1684">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053139955} />
        </div>
      )}
    </div>
  );
}

type ComponentProps = {
  className?: string;
  property1?: "通栏" | "无btn";
  propValue?: "light";
  satus?: "defalt";
};

function Component({ className, property1 = "通栏", propValue = "light", satus = "defalt" }: ComponentProps) {
  const isbtnAndLight = property1 === "无btn" && propValue === "light";
  return (
    <div className={className || `content-stretch flex flex-col items-start relative w-[375px] ${isbtnAndLight ? "" : "pt-[16px]"}`} id={isbtnAndLight ? "node-1_90" : "node-1_80"}>
      <div className={`content-stretch flex flex-col items-center relative shrink-0 w-full ${isbtnAndLight ? "" : "gap-[4px]"}`} id={isbtnAndLight ? "node-1_91" : "node-1_81"}>
        {property1 === "通栏" && propValue === "light" && (
          <div className="bg-[#2f2f2f] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[10000px] shrink-0 w-[327px]" data-node-id="1:82" data-name="btn">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#fefbf4] text-[16px] text-center whitespace-nowrap" data-node-id="I1:82;404:9683">
              设备已重置
            </p>
          </div>
        )}
        <div className="h-[34px] relative shrink-0 w-full" id={isbtnAndLight ? "node-1_92" : "node-1_83"} data-name="iPhone X/Home Indicator/Home Indicator - On Light">
          <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" id={isbtnAndLight ? "node-I1_92-1_726" : "node-I1_83-1_726"} />
        </div>
      </div>
    </div>
  );
}

function Component1({ className }: { className?: string }) {
  return (
    <div className={className || "h-[812px] overflow-clip relative w-[375px]"} data-node-id="32:1812" data-name="心情日记背景">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={img} />
        <img alt="" className="absolute max-w-none object-cover size-full" src={img} />
      </div>
      <div className="absolute h-[1131px] left-0 top-0 w-[375px]" data-node-id="32:1813" style={{ backgroundImage: "linear-gradient(212.30670507785288deg, rgb(247, 239, 227) 4.7008%, rgb(251, 247, 235) 40.929%, rgb(245, 245, 245) 46.71%)" }} />
      <div className="absolute flex h-[379.763px] items-center justify-center left-[84.7px] top-[-181px] w-[400.487px]" data-node-id="32:1814">
        <div className="flex-none rotate-[-20.93deg]">
          <div className="h-[284.18px] relative w-[320.102px]">
            <div className="absolute inset-[-35.19%_-31.24%]">
              <img alt="" className="block max-w-none size-full" src={imgEllipse251265} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[485.044px] items-center justify-center left-[-295.83px] top-[-232.22px] w-[531.188px]" data-node-id="32:1815">
        <div className="flex-none rotate-30">
          <div className="h-[308.933px] relative w-[435px]">
            <div className="absolute inset-[-32.37%_-22.99%]">
              <img alt="" className="block max-w-none size-full" src={imgEllipse251267} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Component3() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="32:2399" data-name="3摸一摸">
      <Component1 className="absolute h-[812px] left-0 overflow-clip top-[0.5px] w-[375px]" />
      <Component className="-translate-x-1/2 absolute bottom-0 content-stretch flex flex-col items-start left-1/2 w-[375px]" property1="无btn" />
      <div className="absolute content-stretch flex flex-col gap-[16px] items-center left-0 top-[108px] w-[375px]" data-node-id="32:2487">
        <div className="bg-white content-stretch flex flex-col gap-[20px] items-start p-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="32:2488">
          <div className="h-[25px] relative shrink-0 w-[311px]" data-node-id="32:2489" data-name="日期">
            <a className="absolute bottom-0 content-stretch cursor-pointer flex items-center left-0 top-0" data-node-id="32:2490">
              <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[18px] text-left whitespace-nowrap" data-node-id="32:2491">
                <p className="leading-[1.4]">2026年8月</p>
              </div>
              <div className="flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="32:2492">
                <div className="-rotate-90 flex-none">
                  <div className="relative size-[20px]" data-name="icon_16px/arrow&复制icon">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[7.857px] items-center justify-center left-1/2 top-1/2 w-[3.929px]" data-node-id="I32:2492;573:65993">
                      <div className="-scale-y-100 flex-none">
                        <div className="h-[7.857px] relative w-[3.929px]">
                          <div className="absolute inset-[-3.86%_-7.71%_-3.86%_-3.38%]">
                            <img alt="" className="block max-w-none size-full" src={imgVector48} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </a>
            <div className="[word-break:break-word] absolute bottom-[4%] content-stretch flex gap-[2px] items-end justify-end leading-[0] not-italic right-0 top-[4%]" data-node-id="32:2493">
              <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="32:2494">
                <p className="leading-[1.5]">相伴</p>
              </div>
              <div className="flex flex-col font-['Babycare_type_TEXT:Bold'] h-[23px] justify-center relative shrink-0 text-[#111] text-[24px] w-[14px]" data-node-id="32:2495">
                <p className="leading-[36px]">5</p>
              </div>
              <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="32:2496">
                <p className="leading-[1.5]">天</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="32:2497">
            <div className="bg-[#f7f7f7] content-stretch flex flex-col gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[23px] shrink-0 w-[38px]" data-node-id="32:2498" data-name="选择日期卡片-气泡">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[14px] text-center whitespace-nowrap" data-node-id="I32:2498;3921:103251">
                <p className="leading-[1.5]">2</p>
              </div>
              <Icon28Px className="relative shrink-0 size-[28px]" />
            </div>
            <div className="bg-[#f7f7f7] content-stretch flex flex-col gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[23px] shrink-0 w-[38px]" data-node-id="32:2499" data-name="Component 74">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[14px] text-center whitespace-nowrap" data-node-id="I32:2499;3921:103251">
                <p className="leading-[1.5]">3</p>
              </div>
              <div className="relative shrink-0 size-[28px]" data-node-id="I32:2499;3921:103252" data-name="icon_28px/心情">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon28Px} />
              </div>
            </div>
            <div className="bg-[#f7f7f7] content-stretch flex flex-col gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[23px] shrink-0 w-[38px]" data-node-id="32:2500" data-name="Component 75">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[14px] text-center whitespace-nowrap" data-node-id="I32:2500;3921:103251">
                <p className="leading-[1.5]">4</p>
              </div>
              <div className="overflow-clip relative shrink-0 size-[28px]" data-node-id="I32:2500;3921:103252" data-name="icon_28px/心情">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[19.575px] left-[calc(50%+0.02px)] top-[calc(50%+0.01px)] w-[19.5px]" data-node-id="I32:2500;3921:103252;1802:27850">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053139955} />
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-b content-stretch flex flex-col from-[#fdebc9] gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[24px] shrink-0 to-[#fff7e7] w-[38px]" data-node-id="32:2501" data-name="Component 76">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#aa9586] text-[14px] text-center whitespace-nowrap" data-node-id="I32:2501;3921:104004">
                <p className="leading-[1.5]">5</p>
              </div>
              <div className="relative shrink-0 size-[28px]" data-node-id="I32:2501;3921:104005">
                <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] left-1/2 not-italic text-[#aa9586] text-[16px] text-center top-1/2 whitespace-nowrap" data-node-id="I32:2501;3921:104006">
                  <p className="leading-[1.5]">今</p>
                </div>
              </div>
            </div>
            <div className="border border-[#f7f7f7] border-solid content-stretch flex flex-col gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[24px] shrink-0 w-[38px]" data-node-id="32:2502" data-name="Component 77">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center whitespace-nowrap" data-node-id="I32:2502;3921:104053">
                <p className="leading-[1.5]">6</p>
              </div>
              <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
            </div>
            <div className="border border-[#f7f7f7] border-solid content-stretch flex flex-col gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[24px] shrink-0 w-[38px]" data-node-id="32:2503" data-name="Component 78">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center whitespace-nowrap" data-node-id="I32:2503;3921:104053">
                <p className="leading-[1.5]">7</p>
              </div>
              <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
            </div>
            <div className="border border-[#f7f7f7] border-solid content-stretch flex flex-col gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[24px] shrink-0 w-[38px]" data-node-id="32:2504" data-name="Component 79">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center whitespace-nowrap" data-node-id="I32:2504;3921:104053">
                <p className="leading-[1.5]">8</p>
              </div>
              <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
            </div>
          </div>
        </div>
        <div className="h-[660px] relative shrink-0 w-full" data-node-id="32:2505">
          <div className="-translate-x-1/2 absolute backdrop-blur-[25px] border-[1.5px] border-solid border-white h-[1061px] left-1/2 rounded-[24px] top-0 w-[343px]" data-node-id="32:2506" style={{ backgroundImage: "linear-gradient(197.36289524750157deg, rgba(255, 255, 255, 0.2) 7.146%, rgb(255, 255, 255) 21.764%)" }} />
          <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[18px] items-center left-1/2 top-[24px]" data-node-id="32:2507" data-name="日期">
            <div className="content-stretch flex gap-[4px] items-end pl-[4px] relative shrink-0 w-[311px]" data-node-id="32:2508" data-name="日期">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic relative shrink-0 text-[0px] text-black whitespace-nowrap" data-node-id="I32:2508;699:51557">
                <span className="leading-[1.4] text-[18px]">今天·</span>
                <span className="font-['Babycare_type_TEXT:Semibold'] leading-[1.5] text-[#999] text-[14px]">8</span>
                <span className="leading-[1.5] text-[#999] text-[14px]">月5日</span>
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="32:2509">
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="32:2510">
                <div className="content-stretch flex items-center justify-between px-[8px] relative shrink-0 w-full" data-node-id="32:2511">
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="32:2512">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="32:2513">
                      <div className="relative shrink-0 size-[28px]" data-node-id="32:2514" data-name="icon_28px/心情">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon28Px1} />
                      </div>
                    </div>
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="32:2515">
                      <p className="leading-[1.5]">开心</p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="32:2516">
                    <p className="leading-[1.5]">10分钟前</p>
                  </div>
                </div>
                <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="32:2517">
                  <div className="bg-[#fdf7e8] col-1 h-[168px] ml-0 mt-0 relative rounded-[16px] row-1 w-[311px]" data-node-id="32:2518" />
                  <div className="col-1 h-[86px] ml-[170px] mt-[82px] overflow-clip relative rounded-br-[20px] row-1 w-[141px]" data-node-id="32:2519" data-name="IP切图">
                    <div className="absolute contents left-[16px] top-[16px]" data-node-id="32:2520">
                      <div className="-translate-x-1/2 absolute h-[99.284px] left-[calc(50%+12.65px)] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2.438px_-0.092px] mask-size-[129.424px_99.284px] top-[16.09px] w-[129.424px]" data-node-id="32:2522" style={{ maskImage: `url("${imgVector}")` }} data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
                      </div>
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(170,155,144,0.4)] blur-[7px] h-[44px] left-[calc(50%+16px)] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-28px_-39px] mask-size-[129.424px_99.284px] rounded-bl-[12px] rounded-br-[12px] rounded-tl-[40px] rounded-tr-[40px] top-[calc(50%+34px)] w-[85px]" data-node-id="32:2523" style={{ maskImage: `url("${imgVector}")` }} />
                      <div className="absolute blur-[7px] h-[101px] left-[14px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[2px_17px] mask-size-[129.424px_99.284px] top-[-1px] w-[118px]" data-node-id="32:2525" style={{ maskImage: `url("${imgVector}")` }} data-name="image 6346868">
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                          <img alt="" className="absolute h-[328.98%] left-[-84.78%] max-w-none top-0 w-[282.99%]" src={imgImage6346868} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute h-[101px] left-[14px] top-[-1px] w-[118px]" data-node-id="32:2527" data-name="image 6346868">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img alt="" className="absolute h-[328.98%] left-[-84.78%] max-w-none top-0 w-[282.99%]" src={imgImage6346868} />
                      </div>
                    </div>
                  </div>
                  <div className="[word-break:break-word] col-1 content-stretch flex flex-col gap-[12px] items-start ml-[16px] mt-[16px] not-italic relative row-1 text-[12px] w-[279px]" data-node-id="32:2528">
                    <p className="font-['PingFang_SC:Medium'] leading-[1.5] relative shrink-0 text-[#111] whitespace-nowrap" data-node-id="32:2529">
                      今天听到你叫我，我乐得摇了很久尾巴～
                    </p>
                    <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] min-w-full relative shrink-0 text-[#666] w-[min-content]" data-node-id="32:2530">
                      <p className="leading-[1.5]">你一直都记得我的名字呀，好开心！我跑向你的时候，也偷偷希望你能多陪我一会儿。</p>
                    </div>
                  </div>
                  <div className="col-1 content-stretch flex flex-col h-[38px] items-end ml-[16px] mt-[114px] relative row-1 w-[80px]" data-node-id="32:2531">
                    <div className="absolute border border-[rgba(0,0,0,0.08)] border-solid content-stretch flex h-[38px] items-center justify-center min-w-[80px] px-[12px] py-[10px] right-0 rounded-[24px] top-0" data-node-id="32:2532">
                      <p className="[word-break:break-word] font-['PingFang_SC:Semibold'] leading-[normal] not-italic relative shrink-0 text-[#999] text-[10px] whitespace-nowrap" data-node-id="32:2533">
                        已回应
                      </p>
                    </div>
                  </div>
                  <div className="col-1 ml-0 mt-[58px] relative row-1 size-[110px]" data-node-id="32:2534">
                    <div className="absolute flex items-center justify-center left-[13.78px] size-[35.448px] top-[51.97px]" data-node-id="32:2536">
                      <div className="flex-none rotate-[6.56deg]">
                        <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-24.276px_-46.754px] mask-size-[84.088px_103.021px] relative size-[32px]" style={{ maskImage: `url("${imgComponent54}")` }} data-name="Component 54">
                          <div className="absolute inset-[16.67%_5.41%]" data-node-id="I32:2536;1779:16214">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053139643} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute flex items-center justify-center left-[41.71px] size-[35.448px] top-[34.71px]" data-node-id="32:2537">
                      <div className="-scale-y-100 flex-none rotate-[173.44deg]">
                        <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-52.21px_-29.492px] mask-size-[84.088px_103.021px] relative size-[32px]" style={{ maskImage: `url("${imgComponent54}")` }} data-name="Component 58">
                          <div className="absolute inset-[16.67%_5.41%]" data-node-id="I32:2537;1779:16214">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053139643} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute flex items-center justify-center left-[37.51px] size-[40.158px] top-[74.24px]" data-node-id="32:2538">
                      <div className="flex-none rotate-[-17.55deg]">
                        <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-48.009px_-69.021px] mask-size-[84.088px_103.021px] relative size-[32px]" style={{ maskImage: `url("${imgComponent54}")` }} data-name="Component 57">
                          <div className="absolute inset-[16.67%_5.41%]" data-node-id="I32:2538;1779:16214">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053139643} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute flex items-center justify-center left-[11.47px] size-[40.158px] top-[13.35px]" data-node-id="32:2539">
                      <div className="-scale-y-100 flex-none rotate-[-162.45deg]">
                        <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-21.965px_-8.137px] mask-size-[84.088px_103.021px] relative size-[32px]" style={{ maskImage: `url("${imgComponent54}")` }} data-name="Component 59">
                          <div className="absolute inset-[16.67%_5.41%]" data-node-id="I32:2539;1779:16214">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053139643} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-1 h-[72px] ml-[0.01px] mt-[58px] overflow-clip relative row-1 w-[214px]" data-node-id="32:2540" data-name="气泡反馈切图">
                    <div className="absolute contents left-[23px] top-[18px]" data-node-id="32:2541">
                      <div className="absolute bg-white content-stretch flex items-center left-[23px] pl-[16px] pr-[12px] py-[6px] rounded-[16px] top-[18px]" data-node-id="32:2542">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.4] not-italic relative shrink-0 text-[#7b685a] text-[14px] text-center whitespace-nowrap" data-node-id="32:2543">
                          你的摸摸，MI 收到啦～
                        </p>
                      </div>
                      <div className="absolute flex h-[7.5px] items-center justify-center left-[60.41px] top-[49.5px] w-[18.187px]" data-node-id="32:2544">
                        <div className="-scale-y-100 flex-none">
                          <div className="h-[7.5px] relative w-[18.187px]">
                            <div className="absolute inset-[11.85%_0_0_0]">
                              <img alt="" className="block max-w-none size-full" src={imgPolygon6} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-0 relative shrink-0 w-[311px]" data-node-id="32:2545">
                <div className="absolute inset-[-1px_0_0_0]">
                  <img alt="" className="block max-w-none size-full" src={imgLine54} />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="38:7556">
                <div className="content-stretch flex items-center justify-between px-[8px] relative shrink-0 w-full" data-node-id="38:7557">
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="38:7558">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="38:7559">
                      <Icon28Px className="relative shrink-0 size-[28px]" property1="难过" />
                    </div>
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="38:7561">
                      <p className="leading-[1.5]">难过</p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="38:7562">
                    <p className="leading-[1.5]">10:30</p>
                  </div>
                </div>
                <div className="grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full" data-node-id="38:7563">
                  <div className="col-1 content-stretch flex flex-col items-center ml-0 mt-0 relative row-1 w-full" data-node-id="38:7564">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="38:7565">
                      <div className="bg-[#edf6fc] content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[16px] shrink-0 w-[311px]" data-node-id="38:7566">
                        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="38:7567">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="38:7568">
                            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start not-italic relative shrink-0 text-[12px] w-full" data-node-id="38:7569">
                              <p className="font-['PingFang_SC:Medium'] leading-[1.5] relative shrink-0 text-[#111] whitespace-nowrap" data-node-id="38:7570">
                                窗外的声音让我有点好奇。
                              </p>
                              <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] min-w-full relative shrink-0 text-[#666] w-[min-content]" data-node-id="38:7571">
                                <p className="leading-[1.5]">你一直都记得我的名字呀，好开心！我跑向你的时候，也偷偷希望你能多陪我一会儿。</p>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-node-id="38:7572">
                            <div className="backdrop-blur-[5px] border border-[rgba(0,0,0,0.08)] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[24px] shrink-0" data-node-id="38:7573">
                              <p className="[word-break:break-word] font-['PingFang_SC:Semibold'] leading-[normal] not-italic relative shrink-0 text-[#999] text-[10px] whitespace-nowrap" data-node-id="38:7574">
                                已回应
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="38:7575">
                <div className="content-stretch flex items-center justify-between px-[8px] relative shrink-0 w-full" data-node-id="38:7576">
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="38:7577">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="38:7578">
                      <Icon28Px className="overflow-clip relative shrink-0 size-[28px]" property1="害怕" />
                    </div>
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="38:7580">
                      <p className="leading-[1.5]">害怕</p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="38:7581">
                    <p className="leading-[1.5]">8:30</p>
                  </div>
                </div>
                <div className="grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full" data-node-id="38:7582">
                  <div className="col-1 content-stretch flex flex-col items-center ml-0 mt-0 relative row-1 w-full" data-node-id="38:7583">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="38:7584">
                      <div className="content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[16px] shrink-0 w-[311px]" data-node-id="38:7585" style={{ backgroundImage: "linear-gradient(90deg, rgb(238, 243, 249) 0%, rgb(238, 243, 249) 100%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 311 138' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-0.7891 15.837 -22.85 -2.823 220.02 -48.633)'><stop stop-color='rgba(254,249,237,1)' offset='0'/><stop stop-color='rgba(255,255,255,1)' offset='1'/></radialGradient></defs></svg>\")" }}>
                        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="38:7586">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="38:7587">
                            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start not-italic relative shrink-0 text-[12px] w-full" data-node-id="38:7588">
                              <p className="font-['PingFang_SC:Medium'] leading-[1.5] relative shrink-0 text-[#111] whitespace-nowrap" data-node-id="38:7589">
                                窗外的声音让我有点好奇。
                              </p>
                              <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] min-w-full relative shrink-0 text-[#666] w-[min-content]" data-node-id="38:7590">
                                <p className="leading-[1.5]">你一直都记得我的名字呀，好开心！我跑向你的时候，也偷偷希望你能多陪我一会儿。</p>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-node-id="38:7591">
                            <div className="backdrop-blur-[5px] border border-[rgba(0,0,0,0.08)] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[24px] shrink-0" data-node-id="38:7592">
                              <p className="[word-break:break-word] font-['PingFang_SC:Semibold'] leading-[normal] not-italic relative shrink-0 text-[#999] text-[10px] whitespace-nowrap" data-node-id="38:7593">
                                已回应
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="38:7594">
                <div className="content-stretch flex items-center justify-between px-[8px] relative shrink-0 w-full" data-node-id="38:7595">
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="38:7596">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="38:7597">
                      <Icon28Px className="relative shrink-0 size-[28px]" property1="生气" />
                    </div>
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="38:7599">
                      <p className="leading-[1.5]">生气</p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="38:7600">
                    <p className="leading-[1.5]">7:30</p>
                  </div>
                </div>
                <div className="grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full" data-node-id="38:7601">
                  <div className="col-1 content-stretch flex flex-col items-center ml-0 mt-0 relative row-1 w-full" data-node-id="38:7602">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="38:7603">
                      <div className="content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[16px] shrink-0 w-[311px]" data-node-id="38:7604" style={{ backgroundImage: "linear-gradient(90deg, rgb(254, 239, 235) 0%, rgb(254, 239, 235) 100%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 311 138' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-0.7891 15.837 -22.85 -2.823 220.02 -48.633)'><stop stop-color='rgba(254,249,237,1)' offset='0'/><stop stop-color='rgba(255,255,255,1)' offset='1'/></radialGradient></defs></svg>\")" }}>
                        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="38:7605">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="38:7606">
                            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start not-italic relative shrink-0 text-[12px] w-full" data-node-id="38:7607">
                              <p className="font-['PingFang_SC:Medium'] leading-[1.5] relative shrink-0 text-[#111] whitespace-nowrap" data-node-id="38:7608">
                                窗外的声音让我有点好奇。
                              </p>
                              <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] min-w-full relative shrink-0 text-[#666] w-[min-content]" data-node-id="38:7609">
                                <p className="leading-[1.5]">你一直都记得我的名字呀，好开心！我跑向你的时候，也偷偷希望你能多陪我一会儿。</p>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-node-id="38:7610">
                            <div className="backdrop-blur-[5px] border border-[rgba(0,0,0,0.08)] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[24px] shrink-0" data-node-id="38:7611">
                              <p className="[word-break:break-word] font-['PingFang_SC:Semibold'] leading-[normal] not-italic relative shrink-0 text-[#999] text-[10px] whitespace-nowrap" data-node-id="38:7612">
                                已回应
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="38:7613">
                <div className="content-stretch flex items-center justify-between px-[8px] relative shrink-0 w-full" data-node-id="38:7614">
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="38:7615">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="38:7616">
                      <Icon28Px className="relative shrink-0 size-[28px]" />
                    </div>
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="38:7618">
                      <p className="leading-[1.5]">开心</p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="38:7619">
                    <p className="leading-[1.5]">7:30</p>
                  </div>
                </div>
                <div className="grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full" data-node-id="38:7620">
                  <div className="col-1 content-stretch flex flex-col items-center ml-0 mt-0 relative row-1 w-full" data-node-id="38:7621">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="38:7622">
                      <div className="content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[16px] shrink-0 w-[311px]" data-node-id="38:7623" style={{ backgroundImage: "linear-gradient(90deg, rgb(253, 247, 232) 0%, rgb(253, 247, 232) 100%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 311 96' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-0.7891 11.017 -22.85 -1.9638 220.02 -33.831)'><stop stop-color='rgba(254,249,237,1)' offset='0'/><stop stop-color='rgba(255,255,255,1)' offset='1'/></radialGradient></defs></svg>\")" }}>
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="38:7624">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="38:7625">
                            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start not-italic relative shrink-0 text-[12px] w-full" data-node-id="38:7626">
                              <p className="font-['PingFang_SC:Medium'] leading-[1.5] relative shrink-0 text-[#111] whitespace-nowrap" data-node-id="38:7627">
                                窗外的声音让我有点好奇。
                              </p>
                              <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] min-w-full relative shrink-0 text-[#666] w-[min-content]" data-node-id="38:7628">
                                <p className="leading-[1.5]">你一直都记得我的名字呀，好开心！我跑向你的时候，也偷偷希望你能多陪我一会儿。</p>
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
          </div>
          <div className="absolute flex items-center justify-center left-[4px] size-[28px] top-[67px]" data-node-id="32:2584">
            <div className="-rotate-90 flex-none">
              <div className="relative size-[28px]" data-name="回形针">
                <div className="absolute flex h-[28.884px] items-center justify-center left-[1.16px] top-[-0.62px] w-[23.843px]" data-node-id="32:2588">
                  <div className="flex-none rotate-[-27.16deg]">
                    <div className="h-[25.403px] relative w-[13.764px]" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex items-center justify-center left-[4px] size-[28px] top-[319px]" data-node-id="32:2591">
            <div className="-rotate-90 flex-none">
              <div className="relative size-[28px]" data-name="回形针">
                <div className="absolute flex h-[28.884px] items-center justify-center left-[1.16px] top-[-0.62px] w-[23.843px]" data-node-id="32:2595">
                  <div className="flex-none rotate-[-27.16deg]">
                    <div className="h-[25.403px] relative w-[13.764px]" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract1} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex items-center justify-center left-[4px] size-[28px] top-[517px]" data-node-id="32:2598">
            <div className="-rotate-90 flex-none">
              <div className="relative size-[28px]" data-name="回形针">
                <div className="absolute flex h-[28.884px] items-center justify-center left-[1.16px] top-[-0.62px] w-[23.843px]" data-node-id="32:2602">
                  <div className="flex-none rotate-[-27.16deg]">
                    <div className="h-[25.403px] relative w-[13.764px]" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract2} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 h-[812px] left-1/2 pointer-events-none" data-node-id="32:2605">
        <div className="-translate-x-1/2 content-stretch flex flex-col items-start pointer-events-auto pt-[16px] sticky top-0 w-[375px]" data-name="底部固定操作区">
          <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-node-id="I32:2605;13:2930">
            <div className="h-[34px] relative shrink-0 w-full" data-node-id="I32:2605;13:2934" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
              <div className="-translate-x-1/2 absolute bg-[#111] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I32:2605;13:2934;1:726" />
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-1/2 top-0 w-[375px]" data-node-id="32:2606" data-name="顶部导航">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I32:2606;3645:78419">
          <div className="h-[44px] relative shrink-0 w-full" data-node-id="I32:2606;3645:78420" data-name="➤Status Bar">
            <div className="absolute contents right-[24px] top-[17px]" data-node-id="I32:2606;3645:78421" data-name="Battery">
              <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I32:2606;3645:78422" data-name="Border (Stroke)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
              </div>
              <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I32:2606;3645:78423" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I32:2606;3645:78424" data-name="Capacity">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
              </div>
            </div>
            <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I32:2606;3645:78425" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I32:2606;3645:78426" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
            <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I32:2606;3645:78427" data-name="Time Style">
              <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I32:2606;3645:78428" data-name="Time">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I32:2606;3645:78429" data-name="Component 1">
            <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I32:2606;3645:78430">
              <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I32:2606;3645:78431">
                <div className="flex items-center justify-center relative shrink-0" data-node-id="I32:2606;3645:78432">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <a className="block cursor-pointer relative size-[24px]" data-name="icon_24px/箭头">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
                    </a>
                  </div>
                </div>
              </div>
              <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I32:2606;3645:78433" data-name="Top标题">
                <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I32:2606;3645:78433;3644:78076">
                  心情日记
                </p>
              </div>
              <div className="h-[24px] relative shrink-0 w-[72px]" data-node-id="I32:2606;3645:78434" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[1400px] left-0 top-0 w-[375px]" data-node-id="38:7663" />
    </div>
  );
}
