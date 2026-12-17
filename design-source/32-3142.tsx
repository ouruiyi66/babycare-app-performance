const assetPathPrefix = "https://www.figma.com/api/mcp/asset/fc6c4f63-b447-4fd5-a6a0-7d72244422a1";
const imgIcon24Px = `${assetPathPrefix}/dfd2c.svg`;
const imgProperty1 = `${assetPathPrefix}/4d7af.svg`;
const imgProperty2 = `${assetPathPrefix}/7c483.svg`;
const imgProperty3 = `${assetPathPrefix}/b1a6a.svg`;
const imgGroup2053139955 = `${assetPathPrefix}/38795.svg`;
const img = `${assetPathPrefix}/97e11.png`;
const imgEllipse251265 = `${assetPathPrefix}/10132.svg`;
const imgEllipse251267 = `${assetPathPrefix}/dda77.svg`;
const imgVector48 = `${assetPathPrefix}/c469a.svg`;
const imgIcon28Px = `${assetPathPrefix}/de5ce.svg`;
const imgIcon28Px1 = `${assetPathPrefix}/29489.svg`;
const imgSubtract = `${assetPathPrefix}/04b8d.svg`;
const imgSubtract1 = `${assetPathPrefix}/0c76b.svg`;
const imgBorderStroke = `${assetPathPrefix}/ba828.svg`;
const imgCap = `${assetPathPrefix}/6d167.svg`;
const imgCapacity = `${assetPathPrefix}/f24bd.svg`;
const imgWifi = `${assetPathPrefix}/de0b5.svg`;
const imgCellularConnection = `${assetPathPrefix}/5849d.svg`;
const imgTime = `${assetPathPrefix}/23058.svg`;

function Icon24Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1:124" data-name="icon_24px/箭头">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
    </div>
  );
}

type Icon28PxProps = {
  className?: string;
  property1?: "开心" | "难过" | "害怕" | "默认";
};

function Icon28Px({ className, property1 = "开心" }: Icon28PxProps) {
  const is = property1 === "害怕";
  const is1 = property1 === "默认";
  const is2 = property1 === "难过";
  return (
    <div className={className || `relative size-[28px] ${is ? "overflow-clip" : ""}`} id={is ? "node-32_1677" : is2 ? "node-32_1671" : is1 ? "node-32_1659" : "node-32_1653"}>
      {["开心", "默认", "难过"].includes(property1) && <img alt="" className="absolute block inset-0 max-w-none size-full" src={is2 ? imgProperty3 : is1 ? imgProperty2 : imgProperty1} />}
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

export default function Component5() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="32:3142" data-name="5心情日记非今日">
      <Component1 className="absolute h-[812px] left-0 overflow-clip top-[0.5px] w-[375px]" />
      <Component className="-translate-x-1/2 absolute bottom-0 content-stretch flex flex-col items-start left-1/2 w-[375px]" property1="无btn" />
      <div className="absolute content-stretch flex flex-col gap-[16px] items-center left-0 top-[108px] w-[375px]" data-node-id="32:3230">
        <div className="bg-white content-stretch flex flex-col gap-[20px] items-center py-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="32:3231" data-name="选中今天之前">
          <div className="h-[25px] relative shrink-0 w-[311px]" data-node-id="32:3232" data-name="日期">
            <div className="absolute bottom-0 content-stretch flex gap-[4px] items-center left-0 top-0" data-node-id="32:3233">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="32:3234">
                <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[18px] whitespace-nowrap" data-node-id="32:3235">
                  <p className="leading-[1.4]">2026年8月</p>
                </div>
                <div className="flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="32:3236">
                  <div className="-rotate-90 flex-none">
                    <div className="relative size-[20px]" data-name="icon_16px/arrow&复制icon">
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[7.857px] items-center justify-center left-1/2 top-1/2 w-[3.929px]" data-node-id="I32:3236;573:65993">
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
              </div>
              <a className="backdrop-blur-[5px] bg-[#f9f3ec] content-stretch cursor-pointer flex items-center justify-center px-[12px] py-[5px] relative rounded-[68px] shrink-0" data-node-id="32:3237">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#aa9586] text-[10px] text-left whitespace-nowrap" data-node-id="32:3238">
                  回到今天
                </p>
              </a>
            </div>
            <div className="[word-break:break-word] absolute bottom-[4%] content-stretch flex gap-[2px] items-end justify-end leading-[0] not-italic right-0 top-[4%]" data-node-id="32:3239">
              <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="32:3240">
                <p className="leading-[1.5]">相伴</p>
              </div>
              <div className="flex flex-col font-['Babycare_type_TEXT:Bold'] h-[23px] justify-center relative shrink-0 text-[#111] text-[24px] w-[14px]" data-node-id="32:3241">
                <p className="leading-[36px]">5</p>
              </div>
              <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="32:3242">
                <p className="leading-[1.5]">天</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="32:3243">
            <div className="bg-[#f7f7f7] content-stretch flex flex-col gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[23px] shrink-0 w-[38px]" data-node-id="32:3244" data-name="选择日期卡片-气泡">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[14px] text-center whitespace-nowrap" data-node-id="I32:3244;3921:103251">
                <p className="leading-[1.5]">2</p>
              </div>
              <Icon28Px className="relative shrink-0 size-[28px]" />
            </div>
            <div className="bg-[#f7f7f7] content-stretch flex flex-col gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[23px] shrink-0 w-[38px]" data-node-id="32:3245" data-name="Component 74">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[14px] text-center whitespace-nowrap" data-node-id="I32:3245;3921:103251">
                <p className="leading-[1.5]">3</p>
              </div>
              <div className="relative shrink-0 size-[28px]" data-node-id="I32:3245;3921:103252" data-name="icon_28px/心情">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon28Px} />
              </div>
            </div>
            <div className="bg-[#f8d686] content-stretch flex flex-col gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[23px] shrink-0 w-[38px]" data-node-id="32:3246" data-name="Component 75">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white whitespace-nowrap" data-node-id="I32:3246;3921:104017">
                <p className="leading-[1.5]">4</p>
              </div>
              <div className="relative shrink-0 size-[28px]" data-node-id="I32:3246;3921:104018" data-name="icon_28px/心情">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon28Px1} />
              </div>
            </div>
            <a className="bg-[#f7f7f7] content-stretch cursor-pointer flex flex-col gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[24px] shrink-0 w-[38px]" data-node-id="32:3247" data-name="Component 76">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[14px] text-center whitespace-nowrap" data-node-id="I32:3247;3921:104238">
                <p className="leading-[1.5]">5</p>
              </div>
              <div className="relative shrink-0 size-[28px]" data-node-id="I32:3247;3921:104239">
                <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] left-1/2 not-italic text-[#111] text-[16px] text-center top-1/2 whitespace-nowrap" data-node-id="I32:3247;3921:104240">
                  <p className="leading-[1.5]">今</p>
                </div>
              </div>
            </a>
            <div className="border border-[#f7f7f7] border-solid content-stretch flex flex-col gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[24px] shrink-0 w-[38px]" data-node-id="32:3248" data-name="Component 77">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center whitespace-nowrap" data-node-id="I32:3248;3921:104053">
                <p className="leading-[1.5]">6</p>
              </div>
              <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
            </div>
            <div className="border border-[#f7f7f7] border-solid content-stretch flex flex-col gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[24px] shrink-0 w-[38px]" data-node-id="32:3249" data-name="Component 78">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center whitespace-nowrap" data-node-id="I32:3249;3921:104053">
                <p className="leading-[1.5]">7</p>
              </div>
              <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
            </div>
            <div className="border border-[#f7f7f7] border-solid content-stretch flex flex-col gap-[2px] items-center pb-[6px] pt-[8px] px-[4px] relative rounded-[24px] shrink-0 w-[38px]" data-node-id="32:3250" data-name="Component 79">
              <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Semibold'] justify-center leading-[0] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-center whitespace-nowrap" data-node-id="I32:3250;3921:104053">
                <p className="leading-[1.5]">8</p>
              </div>
              <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
            </div>
          </div>
        </div>
        <div className="h-[660px] relative shrink-0 w-full" data-node-id="32:3251">
          <div className="-translate-x-1/2 absolute backdrop-blur-[25px] border-[1.5px] border-solid border-white h-[598px] left-1/2 rounded-[24px] top-0 w-[343px]" data-node-id="32:3252" style={{ backgroundImage: "linear-gradient(189.9944327714673deg, rgba(255, 255, 255, 0.2) 7.146%, rgb(255, 255, 255) 21.764%)" }} />
          <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[18px] items-center left-1/2 top-[24px]" data-node-id="32:3253" data-name="日期">
            <div className="content-stretch flex gap-[4px] items-end pl-[4px] relative shrink-0 w-[311px]" data-node-id="32:3254" data-name="日期">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.4] not-italic relative shrink-0 text-[18px] text-black whitespace-nowrap" data-node-id="I32:3254;699:51557">
                8月3日
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-node-id="32:3255">
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="32:3256">
                <div className="content-stretch flex items-center justify-between px-[8px] relative shrink-0 w-full" data-node-id="32:3257">
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="32:3258">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="32:3259">
                      <Icon28Px className="relative shrink-0 size-[28px]" />
                    </div>
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="32:3261">
                      <p className="leading-[1.5]">开心</p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="32:3262">
                    <p className="leading-[1.5]">14:30</p>
                  </div>
                </div>
                <div className="grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full" data-node-id="32:3263">
                  <div className="col-1 content-stretch flex flex-col items-center ml-0 mt-0 relative row-1 w-full" data-node-id="32:3264">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="32:3265">
                      <div className="content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[20px] shrink-0 w-[311px]" data-node-id="32:3266" style={{ backgroundImage: "linear-gradient(90deg, rgb(253, 247, 232) 0%, rgb(253, 247, 232) 100%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 311 138' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-0.7891 15.837 -22.85 -2.823 220.02 -48.633)'><stop stop-color='rgba(254,249,237,1)' offset='0'/><stop stop-color='rgba(255,255,255,1)' offset='1'/></radialGradient></defs></svg>\")" }}>
                        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="32:3267">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="32:3268">
                            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start not-italic relative shrink-0 text-[12px] w-full" data-node-id="32:3269">
                              <p className="font-['PingFang_SC:Medium'] leading-[1.5] relative shrink-0 text-[#111] whitespace-nowrap" data-node-id="32:3270">
                                窗外的声音让我有点好奇。
                              </p>
                              <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] min-w-full relative shrink-0 text-[#666] w-[min-content]" data-node-id="32:3271">
                                <p className="leading-[1.5]">你一直都记得我的名字呀，好开心！我跑向你的时候，也偷偷希望你能多陪我一会儿。</p>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-node-id="32:3272">
                            <div className="backdrop-blur-[5px] border border-[rgba(0,0,0,0.08)] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[24px] shrink-0" data-node-id="32:3273">
                              <p className="[word-break:break-word] font-['PingFang_SC:Semibold'] leading-[normal] not-italic relative shrink-0 text-[#999] text-[10px] whitespace-nowrap" data-node-id="32:3274">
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
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="32:3275">
                <div className="content-stretch flex items-center justify-between px-[8px] relative shrink-0 w-full" data-node-id="32:3276">
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="32:3277">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="32:3278">
                      <Icon28Px className="relative shrink-0 size-[28px]" property1="难过" />
                    </div>
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="32:3280">
                      <p className="leading-[1.5]">难过</p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="32:3281">
                    <p className="leading-[1.5]">10:30</p>
                  </div>
                </div>
                <div className="grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full" data-node-id="32:3282">
                  <div className="col-1 content-stretch flex flex-col items-center ml-0 mt-0 relative row-1 w-full" data-node-id="32:3283">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="32:3284">
                      <div className="bg-[#edf6fc] content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[20px] shrink-0 w-[311px]" data-node-id="32:3285">
                        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="32:3286">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="32:3287">
                            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start not-italic relative shrink-0 text-[12px] w-full" data-node-id="32:3288">
                              <p className="font-['PingFang_SC:Medium'] leading-[1.5] relative shrink-0 text-[#111] whitespace-nowrap" data-node-id="32:3289">
                                窗外的声音让我有点好奇。
                              </p>
                              <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] min-w-full relative shrink-0 text-[#666] w-[min-content]" data-node-id="32:3290">
                                <p className="leading-[1.5]">你一直都记得我的名字呀，好开心！我跑向你的时候，也偷偷希望你能多陪我一会儿。</p>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-node-id="32:3291">
                            <div className="backdrop-blur-[5px] border border-[rgba(0,0,0,0.08)] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[24px] shrink-0" data-node-id="32:3292">
                              <p className="[word-break:break-word] font-['PingFang_SC:Semibold'] leading-[normal] not-italic relative shrink-0 text-[#999] text-[10px] whitespace-nowrap" data-node-id="32:3293">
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
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="32:3294">
                <div className="content-stretch flex items-center justify-between px-[8px] relative shrink-0 w-full" data-node-id="32:3295">
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="32:3296">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="32:3297">
                      <Icon28Px className="overflow-clip relative shrink-0 size-[28px]" property1="害怕" />
                    </div>
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="32:3299">
                      <p className="leading-[1.5]">害怕</p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] flex flex-col font-['Babycare_type_TEXT:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="32:3300">
                    <p className="leading-[1.5]">8:30</p>
                  </div>
                </div>
                <div className="grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full" data-node-id="32:3301">
                  <div className="col-1 content-stretch flex flex-col items-center ml-0 mt-0 relative row-1 w-full" data-node-id="32:3302">
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="32:3303">
                      <div className="content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[20px] shrink-0 w-[311px]" data-node-id="32:3304" style={{ backgroundImage: "linear-gradient(90deg, rgb(238, 243, 249) 0%, rgb(238, 243, 249) 100%), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 311 138' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-0.7891 15.837 -22.85 -2.823 220.02 -48.633)'><stop stop-color='rgba(254,249,237,1)' offset='0'/><stop stop-color='rgba(255,255,255,1)' offset='1'/></radialGradient></defs></svg>\")" }}>
                        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="32:3305">
                          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="32:3306">
                            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start not-italic relative shrink-0 text-[12px] w-full" data-node-id="32:3307">
                              <p className="font-['PingFang_SC:Medium'] leading-[1.5] relative shrink-0 text-[#111] whitespace-nowrap" data-node-id="32:3308">
                                窗外的声音让我有点好奇。
                              </p>
                              <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] min-w-full relative shrink-0 text-[#666] w-[min-content]" data-node-id="32:3309">
                                <p className="leading-[1.5]">你一直都记得我的名字呀，好开心！我跑向你的时候，也偷偷希望你能多陪我一会儿。</p>
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-node-id="32:3310">
                            <div className="backdrop-blur-[5px] border border-[rgba(0,0,0,0.08)] border-solid content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[24px] shrink-0" data-node-id="32:3311">
                              <p className="[word-break:break-word] font-['PingFang_SC:Semibold'] leading-[normal] not-italic relative shrink-0 text-[#999] text-[10px] whitespace-nowrap" data-node-id="32:3312">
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
            </div>
          </div>
          <div className="absolute flex items-center justify-center left-[4px] size-[28px] top-[67px]" data-node-id="32:3313">
            <div className="-rotate-90 flex-none">
              <div className="relative size-[28px]">
                <div className="absolute flex h-[28.884px] items-center justify-center left-[1.16px] top-[-0.62px] w-[23.843px]" data-node-id="32:3317">
                  <div className="flex-none rotate-[-27.16deg]">
                    <div className="h-[25.403px] relative w-[13.764px]" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex items-center justify-center left-[4px] size-[28px] top-[265px]" data-node-id="32:3320">
            <div className="-rotate-90 flex-none">
              <div className="relative size-[28px]">
                <div className="absolute flex h-[28.884px] items-center justify-center left-[1.16px] top-[-0.62px] w-[23.843px]" data-node-id="32:3324">
                  <div className="flex-none rotate-[-27.16deg]">
                    <div className="h-[25.403px] relative w-[13.764px]" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract1} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute flex items-center justify-center left-[4px] size-[28px] top-[463px]" data-node-id="32:3327">
            <div className="-rotate-90 flex-none">
              <div className="relative size-[28px]">
                <div className="absolute flex h-[28.884px] items-center justify-center left-[1.16px] top-[-0.62px] w-[23.843px]" data-node-id="32:3331">
                  <div className="flex-none rotate-[-27.16deg]">
                    <div className="h-[25.403px] relative w-[13.764px]" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 h-[812px] left-1/2 pointer-events-none" data-node-id="32:3334">
        <div className="-translate-x-1/2 content-stretch flex flex-col items-start pointer-events-auto pt-[16px] sticky top-0 w-[375px]" data-name="底部固定操作区">
          <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-node-id="I32:3334;13:2930">
            <div className="h-[34px] relative shrink-0 w-full" data-node-id="I32:3334;13:2934" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
              <div className="-translate-x-1/2 absolute bg-[#111] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I32:3334;13:2934;1:726" />
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-1/2 top-0 w-[375px]" data-node-id="32:3345" data-name="顶部导航">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I32:3345;3645:78419">
          <div className="h-[44px] relative shrink-0 w-full" data-node-id="I32:3345;3645:78420" data-name="➤Status Bar">
            <div className="absolute contents right-[24px] top-[17px]" data-node-id="I32:3345;3645:78421" data-name="Battery">
              <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I32:3345;3645:78422" data-name="Border (Stroke)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
              </div>
              <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I32:3345;3645:78423" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I32:3345;3645:78424" data-name="Capacity">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
              </div>
            </div>
            <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I32:3345;3645:78425" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I32:3345;3645:78426" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
            <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I32:3345;3645:78427" data-name="Time Style">
              <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I32:3345;3645:78428" data-name="Time">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I32:3345;3645:78429" data-name="Component 1">
            <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I32:3345;3645:78430">
              <a className="content-stretch cursor-pointer flex items-center relative shrink-0 w-[72px]" data-node-id="I32:3345;3645:78431">
                <Icon24Px className="flex items-center justify-center relative shrink-0" />
              </a>
              <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I32:3345;3645:78433" data-name="Top标题">
                <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I32:3345;3645:78433;3644:78076">
                  心情日记
                </p>
              </div>
              <div className="h-[24px] relative shrink-0 w-[72px]" data-node-id="I32:3345;3645:78434" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
