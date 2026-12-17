const assetPathPrefix = "https://www.figma.com/api/mcp/asset/6b1ed7d0-56fa-492c-8e67-d1fbb37b8070";
const imgProperty1 = `${assetPathPrefix}/4d7af.svg`;
const imgProperty2 = `${assetPathPrefix}/7c483.svg`;
const imgProperty3 = `${assetPathPrefix}/b1a6a.svg`;
const imgImage6346870 = `${assetPathPrefix}/0955c.png`;
const imgImage6346869 = `${assetPathPrefix}/35d29.svg`;
const imgImage6346868 = `${assetPathPrefix}/29ff9.svg`;
const imgIcon28Px = `${assetPathPrefix}/dfa20.svg`;
const imgVector48 = `${assetPathPrefix}/3de67.svg`;
const imgVector49 = `${assetPathPrefix}/e728a.svg`;
const imgEllipse251402 = `${assetPathPrefix}/e48dd.svg`;
const imgIcon28Px1 = `${assetPathPrefix}/d6c46.svg`;
const imgGroup2053139955 = `${assetPathPrefix}/3bf81.svg`;

type BtnProps = {
  className?: string;
  name?: "popup";
  property1?: "分区副按钮" | "分区主按钮";
  property2?: "单文案";
  propValue?: "light";
};

function Btn({ className, name = "popup", property1 = "分区主按钮", property2 = "单文案", propValue = "light" }: BtnProps) {
  const isAndAndLight = property1 === "分区副按钮" && property2 === "单文案" && propValue === "light";
  return (
    <div className={className || `content-stretch flex h-[44px] items-center justify-center p-[10px] relative rounded-[10000px] w-[122px] ${isAndAndLight ? "bg-[rgba(190,190,190,0.2)]" : "bg-[var(--2f2f2f,#2f2f2f)]"}`} id={isAndAndLight ? "node-1_52" : "node-1_44"}>
      <p className={`[word-break:break-word] font-["PingFang_SC:Medium"] leading-[1.5] not-italic relative shrink-0 text-[16px] text-center whitespace-nowrap ${isAndAndLight ? "text-[#111]" : "text-[#fefbf4]"}`} id={isAndAndLight ? "node-1_53" : "node-1_45"}>
        {isAndAndLight ? "取消" : "设备已重置"}
      </p>
    </div>
  );
}

type Icon28PxProps = {
  className?: string;
  property1?: "开心" | "难过" | "默认";
};

function Icon28Px({ className, property1 = "开心" }: Icon28PxProps) {
  const is = property1 === "默认";
  const is1 = property1 === "难过";
  return (
    <div className={className || "relative size-[28px]"} id={is1 ? "node-32_1671" : is ? "node-32_1659" : "node-32_1653"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={is1 ? imgProperty3 : is ? imgProperty2 : imgProperty1} />
    </div>
  );
}

function Component({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="32:1929" data-name="绑定第一天-猫猫">
      <div className="absolute contents left-[8px] top-px" data-node-id="32:1934" data-name="Mask group">
        <div className="absolute h-[5px] left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[8px_-1px] mask-size-[7px_8px] top-[2px] w-[22px]" data-node-id="32:1936" style={{ maskImage: `url("${imgImage6346869}")` }} data-name="image 6346869">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[1143.55%] left-[-8.29%] max-w-none top-[-5.11%] w-[350.71%]" src={imgImage6346870} />
          </div>
        </div>
      </div>
      <div className="absolute contents left-[2.27px] top-[3.5px]" data-node-id="32:1937" data-name="Mask group">
        <div className="absolute h-[21px] left-px mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0.268px_-0.5px] mask-size-[21.732px_22.144px] top-[3px] w-[22px]" data-node-id="32:1939" style={{ maskImage: `url("${imgImage6346868}")` }} data-name="image 6346868">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[373.4%] left-[-8.29%] max-w-none top-[-15.95%] w-[350.71%]" src={imgImage6346870} />
          </div>
        </div>
      </div>
    </div>
  );
}

type Component1Props = {
  className?: string;
  property1?: "过去-默认";
};

function Component1({ className, property1 = "过去-默认" }: Component1Props) {
  return (
    <div className={className || "content-stretch flex flex-col items-center relative w-[24px]"} data-node-id="32:1912">
      <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#111] text-[12px] text-center w-[min-content]" data-node-id="32:1913">
        5
      </p>
      <div className="relative shrink-0 size-[24px]" data-node-id="32:1914" data-name="icon_28px/心情">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon28Px} />
      </div>
    </div>
  );
}

export default function Frame2116769030() {
  return (
    <div className="bg-white content-stretch flex items-center overflow-clip relative rounded-[40px] size-full" data-node-id="32:2816">
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-[311px]" data-node-id="32:2817">
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="32:2818">
          <div className="bg-white content-stretch flex items-center justify-center py-[28px] relative shrink-0 w-full" data-node-id="32:2819" data-name="日期">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px px-[28px] relative" data-node-id="32:2820">
              <div className="flex items-center justify-center relative shrink-0" data-node-id="32:2821">
                <div className="-scale-y-100 flex-none rotate-180">
                  <div className="bg-[var(--小面积背景色-深,#ebebeb)] overflow-clip relative rounded-[106px] size-[24px]">
                    <div className="absolute flex items-center justify-center left-[5px] size-[16px] top-[4px]" data-node-id="32:2823">
                      <div className="flex-none rotate-180">
                        <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I32:2823;573:65993">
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
              <div className="content-stretch flex h-[20px] items-center justify-center relative shrink-0" data-node-id="32:2824">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="32:2827">
                  2026年8月
                </p>
              </div>
              <div className="flex items-center justify-center relative shrink-0" data-node-id="32:2828">
                <div className="-scale-y-100 flex-none rotate-180">
                  <div className="bg-[var(--小面积背景色-深,#ebebeb)] opacity-40 overflow-clip relative rounded-[106px] size-[24px]">
                    <div className="absolute flex items-center justify-center left-[3px] size-[16px] top-[4px]" data-node-id="32:2830">
                      <div className="flex-none rotate-180">
                        <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I32:2830;475:19904">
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
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[24px] top-1/2" data-node-id="32:2831">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="relative size-[24px]">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251402} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0" data-node-id="32:2832">
            <div className="[word-break:break-word] content-stretch flex font-['PingFang_SC:Medium'] items-center justify-between leading-[1.5] not-italic px-[8px] relative shrink-0 text-[#111] text-[14px] w-[255px] whitespace-nowrap" data-node-id="32:2833">
              <p className="relative shrink-0" data-node-id="32:2834">
                日
              </p>
              <p className="relative shrink-0" data-node-id="32:2835">
                一
              </p>
              <p className="relative shrink-0" data-node-id="32:2836">
                二
              </p>
              <p className="relative shrink-0" data-node-id="32:2837">
                三
              </p>
              <p className="relative shrink-0" data-node-id="32:2838">
                四
              </p>
              <p className="relative shrink-0" data-node-id="32:2839">
                五
              </p>
              <p className="relative shrink-0" data-node-id="32:2840">
                六
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-[263px]" data-node-id="32:2841">
              <div className="content-stretch flex gap-[14px] h-[39px] items-center relative shrink-0" data-node-id="32:2842">
                <Component1 className="content-stretch flex flex-col items-center opacity-0 relative shrink-0 w-[24px]" />
                <Component1 className="content-stretch flex flex-col items-center opacity-0 relative shrink-0 w-[24px]" />
                <Component1 className="content-stretch flex flex-col items-center opacity-0 relative shrink-0 w-[24px]" />
                <Component1 className="content-stretch flex flex-col items-center opacity-0 relative shrink-0 w-[24px]" />
                <div className="content-stretch flex flex-col items-center relative shrink-0 w-[24px]" data-node-id="32:2847">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#111] text-[12px] text-center w-[min-content]" data-node-id="32:2848">
                    1
                  </p>
                  <Component className="relative shrink-0 size-[24px]" />
                </div>
                <div className="content-stretch flex flex-col items-center relative shrink-0 w-[24px]" data-node-id="32:2850">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#111] text-[12px] text-center w-[min-content]" data-node-id="I32:2850;3759:35288">
                    2
                  </p>
                  <div className="relative shrink-0 size-[24px]" data-node-id="I32:2850;3970:16734" data-name="icon_28px/心情">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon28Px1} />
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-center relative shrink-0 w-[24px]" data-node-id="32:2851">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#111] text-[12px] text-center w-[min-content]" data-node-id="I32:2851;3759:35288">
                    3
                  </p>
                  <Icon28Px className="relative shrink-0 size-[24px]" property1="难过" />
                </div>
              </div>
              <div className="content-stretch flex gap-[14px] h-[39px] items-center relative shrink-0" data-node-id="32:2852">
                <div className="bg-[#fab395] content-stretch flex flex-col items-center relative rounded-[24px] shrink-0 w-[24px]" data-node-id="32:2853">
                  <div className="bg-[#7292c2] content-stretch flex flex-col items-center p-[4px] relative rounded-[1000px] shrink-0 w-[32px]" data-node-id="I32:2853;3759:36606">
                    <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I32:2853;3759:36563">
                      4
                    </p>
                    <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I32:2853;3970:17356" data-name="icon_28px/心情">
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[16.778px] left-[calc(50%+0.01px)] top-1/2 w-[16.714px]" data-node-id="I32:2853;3970:17356;1802:27850">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053139955} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-col items-center not-italic relative shrink-0 text-[#111] text-center w-[24px]" data-node-id="32:2854">
                  <p className="font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full relative shrink-0 text-[12px] w-[min-content]" data-node-id="I32:2854;3759:36529">
                    5
                  </p>
                  <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] relative shrink-0 text-[16px] whitespace-nowrap" data-node-id="I32:2854;3759:36544">
                    <p className="leading-[1.5]">今</p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2855">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2855;3759:36537">
                    6
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2856">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2856;3759:36537">
                    7
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2857">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2857;3759:36537">
                    8
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2858">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2858;3759:36537">
                    9
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2859">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2859;3759:36537">
                    10
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
              </div>
              <div className="content-stretch flex gap-[14px] h-[39px] items-center relative shrink-0" data-node-id="32:2860">
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2861">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2861;3759:36537">
                    11
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2862">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2862;3759:36537">
                    12
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2863">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2863;3759:36537">
                    13
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2864">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2864;3759:36537">
                    14
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2865">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2865;3759:36537">
                    15
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2866">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2866;3759:36537">
                    16
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2867">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2867;3759:36537">
                    17
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
              </div>
              <div className="content-stretch flex gap-[14px] h-[39px] items-center relative shrink-0" data-node-id="32:2868">
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2869">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2869;3759:36537">
                    18
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2870">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2870;3759:36537">
                    19
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2871">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2871;3759:36537">
                    20
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2872">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2872;3759:36537">
                    21
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2873">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2873;3759:36537">
                    22
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2874">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2874;3759:36537">
                    23
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2875">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2875;3759:36537">
                    24
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
              </div>
              <div className="content-stretch flex gap-[14px] h-[39px] items-center relative shrink-0" data-node-id="32:2876">
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2877">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2877;3759:36537">
                    25
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2878">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2878;3759:36537">
                    26
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2879">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2879;3759:36537">
                    27
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2880">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2880;3759:36537">
                    28
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2881">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2881;3759:36537">
                    29
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2882">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2882;3759:36537">
                    30
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
                <div className="content-stretch flex flex-col h-[39px] items-center relative shrink-0 w-[24px]" data-node-id="32:2883">
                  <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] mb-[-3px] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] text-center w-[min-content]" data-node-id="I32:2883;3759:36537">
                    31
                  </p>
                  <Icon28Px className="relative shrink-0 size-[28px]" property1="默认" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start pb-[28px] pt-[32px] relative rounded-bl-[40px] rounded-br-[40px] shrink-0 w-[311px]" data-node-id="32:2884" data-name="弹窗btn">
          <div className="content-stretch flex gap-[11px] items-start justify-center px-[28px] relative shrink-0 w-full" data-node-id="I32:2884;3581:73317">
            <Btn className="bg-[rgba(190,190,190,0.2)] content-stretch flex flex-[1_0_0] h-[44px] items-center justify-center min-w-px p-[10px] relative rounded-[10000px]" property1="分区副按钮" />
            <a className="bg-[#2f2f2f] content-stretch cursor-pointer flex flex-[1_0_0] h-[44px] items-center justify-center min-w-px p-[10px] relative rounded-[10000px]" data-node-id="I32:2884;3581:73324" data-name="btn">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#fefbf4] text-[16px] text-center whitespace-nowrap" data-node-id="I32:2884;3581:73324;404:9703">
                确认
              </p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
