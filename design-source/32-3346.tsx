const assetPathPrefix = "https://www.figma.com/api/mcp/asset/5d0ac582-f78f-4366-a34f-6b59e33ef36c";
const imgIcon24Px = `${assetPathPrefix}/dfd2c.svg`;
const imgGroup2053140487 = `${assetPathPrefix}/0bb89.svg`;
const imgGroup2053139955 = `${assetPathPrefix}/03073.svg`;
const imgGroup2053140593 = `${assetPathPrefix}/40590.svg`;
const img = `${assetPathPrefix}/97e11.png`;
const imgImage6346868 = `${assetPathPrefix}/0955c.png`;
const imgImage6346876 = `${assetPathPrefix}/6217f.png`;
const imgImage6346873 = `${assetPathPrefix}/88faa.png`;
const imgImage6346877 = `${assetPathPrefix}/c23e9.png`;
const imgEllipse251265 = `${assetPathPrefix}/9bf17.svg`;
const imgEllipse251267 = `${assetPathPrefix}/dda77.svg`;
const imgRectangle34627331 = `${assetPathPrefix}/943bc.svg`;
const imgLine53 = `${assetPathPrefix}/baf73.svg`;
const imgSubtract = `${assetPathPrefix}/cc884.svg`;
const imgSubtract1 = `${assetPathPrefix}/5a90b.svg`;
const imgImage6346875 = `${assetPathPrefix}/5a786.svg`;
const imgVector4471 = `${assetPathPrefix}/2795a.svg`;
const imgSubtract2 = `${assetPathPrefix}/708e9.svg`;
const imgSubtract3 = `${assetPathPrefix}/4d0c1.svg`;
const imgSubtract4 = `${assetPathPrefix}/3050b.svg`;
const imgSubtract5 = `${assetPathPrefix}/5fad6.svg`;
const img1 = `${assetPathPrefix}/3b778.svg`;
const imgIcon24Px1 = `${assetPathPrefix}/e4f6d.svg`;
const imgGroup2053139643 = `${assetPathPrefix}/e25c1.svg`;
const imgGroup2053140404 = `${assetPathPrefix}/90236.svg`;
const imgGroup2053139627 = `${assetPathPrefix}/29dc4.svg`;
const img2 = `${assetPathPrefix}/141d5.svg`;
const imgGroup2053140498 = `${assetPathPrefix}/b091a.svg`;
const imgGroup2053140497 = `${assetPathPrefix}/a63d0.svg`;
const imgFrame2116769074 = `${assetPathPrefix}/d3ad5.svg`;
const imgBorderStroke = `${assetPathPrefix}/ba828.svg`;
const imgCap = `${assetPathPrefix}/6d167.svg`;
const imgCapacity = `${assetPathPrefix}/f24bd.svg`;
const imgWifi = `${assetPathPrefix}/de0b5.svg`;
const imgCellularConnection = `${assetPathPrefix}/5849d.svg`;
const imgTime = `${assetPathPrefix}/23058.svg`;
const imgGroup2053140483 = `${assetPathPrefix}/b22cf.svg`;

type ComponentProps = {
  className?: string;
  property1?: "无btn";
  propValue?: "light";
  satus?: "defalt";
};

function Component({ className, property1 = "无btn", propValue = "light", satus = "defalt" }: ComponentProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start relative w-[375px]"} data-node-id="1:90">
      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="1:91">
        <div className="h-[34px] relative shrink-0 w-full" data-node-id="1:92" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
          <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I1:92;1:726" />
        </div>
      </div>
    </div>
  );
}

function Icon24Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1:124" data-name="icon_24px/箭头">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
    </div>
  );
}

function Icon16PxTipsIcon({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="32:1976" data-name="icon_16px/tips icon">
      <div className="absolute flex items-center justify-center left-[-2.31px] size-[22.627px] top-[-2.31px]" data-node-id="32:1977">
        <div className="-rotate-45 flex-none">
          <div className="relative size-[16px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140487} />
          </div>
        </div>
      </div>
    </div>
  );
}

type Icon28PxProps = {
  className?: string;
  property1?: "成长阶段" | "性格倾向";
};

function Icon28Px({ className, property1 = "成长阶段" }: Icon28PxProps) {
  const is = property1 === "性格倾向";
  return (
    <div className={className || "relative size-[28px]"} id={is ? "node-32_1962" : "node-32_1952"}>
      <div className={`absolute ${is ? "h-[16.397px] left-[2.5px] top-[6px] w-[21.51px]" : "h-[18.067px] left-[5px] top-[5.5px] w-[18px]"}`} id={is ? "node-32_1972" : "node-32_1953"}>
        <div className={`absolute ${is ? "inset-[-4.57%_-3.49%]" : "inset-[-4.33%_-4.17%_-4.02%_-4.17%]"}`}>
          <img alt="" className="block max-w-none size-full" src={is ? imgGroup2053140593 : imgGroup2053139955} />
        </div>
      </div>
    </div>
  );
}

export default function Component1() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="32:3346" data-name="1成长档案">
      <div className="absolute h-[1338px] left-0 top-0 w-[375px]" data-node-id="38:7698" />
      <div className="absolute h-[812px] left-0 overflow-clip top-0 w-[375px]" data-node-id="32:3347" data-name="成长档案背景">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={img} />
          <img alt="" className="absolute max-w-none object-cover size-full" src={img} />
        </div>
        <div className="absolute h-[1131px] left-0 top-0 w-[375px]" data-node-id="32:3348" style={{ backgroundImage: "linear-gradient(180.20894074689065deg, rgb(247, 239, 227) 0%, rgb(251, 247, 235) 24.811%, rgb(245, 245, 245) 28.766%)" }} />
        <div className="absolute flex h-[442.353px] items-center justify-center left-[38.68px] top-[-181px] w-[463.706px]" data-node-id="32:3349">
          <div className="flex-none rotate-[-20.93deg]">
            <div className="h-[332.351px] relative w-[369.366px]">
              <div className="absolute inset-[-30.09%_-27.07%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse251265} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[485.044px] items-center justify-center left-[-295.83px] top-[-232.22px] w-[531.188px]" data-node-id="32:3350">
          <div className="flex-none rotate-30">
            <div className="h-[308.933px] relative w-[435px]">
              <div className="absolute inset-[-32.37%_-22.99%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse251267} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[449px] left-[16px] top-[108px] w-[343px]" data-node-id="32:3361">
        <div className="absolute h-[195px] left-0 top-0 w-[343px]" data-node-id="32:3362" data-name="卡片背景">
          <div className="-translate-x-1/2 absolute flex h-[263px] items-center justify-center left-1/2 top-0 w-[343px]" data-node-id="32:3363">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[263px] relative w-[343px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle34627331} />
              </div>
            </div>
          </div>
          <div className="absolute h-[222px] left-0 overflow-clip top-0 w-[176px]" data-node-id="32:3364" data-name="猫猫">
            <div className="absolute h-[231px] left-[-34px] top-[-9px] w-[225.737px]" data-node-id="32:3366" data-name="image 6346868">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[317.47%] left-0 max-w-none top-0 w-[324.87%]" src={imgImage6346868} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[188px] top-[16px]" data-node-id="32:3367">
          <div className="[word-break:break-word] content-stretch flex gap-[6px] items-end justify-center not-italic relative shrink-0 whitespace-nowrap" data-node-id="32:3368">
            <p className="font-['PingFang_SC:Medium'] leading-[1.4] relative shrink-0 text-[18px] text-black" data-node-id="32:3369">
              松果
            </p>
            <p className="font-['Babycare_type_TEXT:Semibold'] leading-[1.5] relative shrink-0 text-[#666] text-[12px]" data-node-id="32:3370">
              2026-08-05
            </p>
          </div>
          <div className="h-0 relative shrink-0 w-[137px]" data-node-id="32:3371">
            <div className="absolute inset-[-1px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine53} />
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="32:3372">
            <div className="content-stretch drop-shadow-[0px_2px_4px_rgba(0,0,0,0.03)] flex gap-[10px] items-center relative rounded-[34px] shrink-0 w-[137px]" data-node-id="32:3373" data-name="成长阶段">
              <div className="bg-[rgba(255,255,255,0.75)] border-[1.5px] border-solid border-white overflow-clip relative rounded-[47px] shrink-0 size-[36px]" data-node-id="32:3374" data-name="成长阶段icon">
                <Icon28Px className="absolute left-[2.5px] size-[28px] top-[2.5px]" />
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="32:3376">
                <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="32:3377">
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="32:3378">
                    成长阶段
                  </p>
                </div>
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="32:3379" data-name="标签-常规标签">
                  <div className="h-[19px] relative shrink-0 w-[5px]" data-node-id="I32:3379;930:19585" data-name="Subtract">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract} />
                  </div>
                  <div className="bg-[rgba(229,222,209,0.6)] content-stretch flex h-[19px] items-start p-[2px] relative shrink-0" data-node-id="I32:3379;930:19586">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[normal] not-italic relative shrink-0 text-[#7b685a] text-[10px] whitespace-nowrap" data-node-id="I32:3379;930:19589">
                      幼年期
                    </p>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I32:3379;930:19590">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="h-[19px] relative w-[5px]" data-name="Subtract">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract1} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch drop-shadow-[0px_2px_4px_rgba(0,0,0,0.03)] flex gap-[10px] items-center relative rounded-[34px] shrink-0 w-[137px]" data-node-id="32:3380" data-name="成长阶段">
              <div className="bg-[rgba(255,255,255,0.75)] border-[1.5px] border-solid border-white overflow-clip relative rounded-[47px] shrink-0 size-[36px]" data-node-id="32:3381" data-name="icon-性格倾向">
                <Icon28Px className="absolute left-[2.5px] size-[28px] top-[2.5px]" property1="性格倾向" />
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="32:3383">
                <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="32:3384">
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[12px] whitespace-nowrap" data-node-id="32:3385">
                    性格倾向
                  </p>
                </div>
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="32:3386" data-name="标签-常规标签">
                  <div className="h-[19px] relative shrink-0 w-[5px]" data-node-id="I32:3386;930:19585" data-name="Subtract">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract} />
                  </div>
                  <div className="bg-[rgba(229,222,209,0.6)] content-stretch flex h-[19px] items-start p-[2px] relative shrink-0" data-node-id="I32:3386;930:19586">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[normal] not-italic relative shrink-0 text-[#7b685a] text-[10px] whitespace-nowrap" data-node-id="I32:3386;930:19589">
                      好动社牛咪
                    </p>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I32:3386;930:19590">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="h-[19px] relative w-[5px]" data-name="Subtract">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract1} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute backdrop-blur-[10px] border border-solid border-white content-stretch flex flex-col gap-[12px] items-start left-0 p-[16px] rounded-[24px] top-[182px] w-[343px]" data-node-id="32:3387" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 343 267' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(23.186 25.425 -10.392 16.897 59.6 12.749)'><stop stop-color='rgba(255,255,255,0.7)' offset='0'/><stop stop-color='rgba(255,255,255,1)' offset='1'/></radialGradient></defs></svg>\")" }}>
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-[309px]" data-node-id="32:3388">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic relative shrink-0 text-[0px] text-black whitespace-nowrap" data-node-id="32:3389">
              <span className="font-['Babycare_type_TEXT:Semibold'] leading-[1.5] text-[16px]">Ta</span>
              <span className="leading-[1.5] text-[16px]">的成长阶段</span>
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0 w-full" data-node-id="32:3390">
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="32:3391">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="32:3392">
                <div className="bg-[#ededed] col-1 h-[12px] ml-0 mt-[12px] relative rounded-[16px] row-1 w-[309px]" data-node-id="32:3393" />
                <div className="bg-gradient-to-r col-1 from-[#faefd9] h-[12px] ml-0 mt-[12px] relative rounded-[16px] row-1 to-[#efddbb] w-[155px]" data-node-id="32:3394" />
                <div className="col-1 ml-[136px] mt-0 overflow-clip relative row-1 size-[36px]" data-node-id="32:3395" data-name="猫猫头">
                  <div className="-translate-y-1/2 absolute flex h-[56.291px] items-center justify-center left-[-5px] top-[calc(50%-1px)] w-[44.069px]" data-node-id="32:3396">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="h-[56.291px] relative w-[44.069px]" data-name="主视觉">
                        <div className="absolute contents left-[1.88px] top-[14.34px]" data-node-id="32:3397">
                          <div className="absolute contents left-[5.79px] top-[37.64px]" data-node-id="32:3398" data-name="Mask group">
                            <div className="absolute h-[33.114px] left-[-9.6px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[15.178px_19.687px] mask-size-[40.572px_12.906px] opacity-30 top-[14.2px] w-[67.153px]" data-node-id="32:3400" style={{ maskImage: `url("${imgImage6346875}")` }} data-name="image 6346875">
                              <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgImage6346876} />
                            </div>
                          </div>
                          <div className="absolute h-[4.816px] left-[7.1px] top-[37.5px] w-[30.561px]" data-node-id="32:3401">
                            <div className="absolute inset-[-29.28%_-4.61%]">
                              <img alt="" className="block max-w-none size-full" src={imgVector4471} />
                            </div>
                          </div>
                          <div className="absolute h-[10.459px] left-[3.41px] top-[33.37px] w-[38.546px]" data-node-id="32:3402" data-name="image 6346873">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img alt="" className="absolute h-[570.47%] left-[-307.58%] max-w-none top-[-316.21%] w-[407.48%]" src={imgImage6346873} />
                            </div>
                          </div>
                          <div className="absolute h-[28.204px] left-[1.88px] top-[14.34px] w-[37.488px]" data-node-id="32:3403" data-name="image 6346876">
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                              <img alt="" className="absolute h-full left-[-0.67%] max-w-none top-0 w-[100.71%]" src={imgImage6346877} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="32:3404">
                <div className="h-[19px] relative shrink-0 w-[42px]" data-node-id="32:3405">
                  <div className="absolute content-stretch flex items-center left-0 top-0" data-node-id="32:3406" data-name="标签-常规标签">
                    <div className="h-[19px] relative shrink-0 w-[5px]" data-node-id="I32:3406;930:19585" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract2} />
                    </div>
                    <div className="bg-[rgba(229,222,209,0.5)] content-stretch flex h-[19px] items-start p-[2px] relative shrink-0" data-node-id="I32:3406;930:19586">
                      <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[normal] not-italic relative shrink-0 text-[#7b685a] text-[10px] whitespace-nowrap" data-node-id="I32:3406;930:19589">
                        新生期
                      </p>
                    </div>
                    <div className="flex items-center justify-center relative shrink-0" data-node-id="I32:3406;930:19590">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="h-[19px] relative w-[5px]" data-name="Subtract">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract3} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="32:3407" data-name="标签-常规标签">
                  <div className="h-[19px] relative shrink-0 w-[5px]" data-node-id="I32:3407;930:19585" data-name="Subtract">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract2} />
                  </div>
                  <div className="bg-[rgba(229,222,209,0.5)] content-stretch flex h-[19px] items-start p-[2px] relative shrink-0" data-node-id="I32:3407;930:19586">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[normal] not-italic relative shrink-0 text-[#7b685a] text-[10px] whitespace-nowrap" data-node-id="I32:3407;930:19589">
                      幼年期
                    </p>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I32:3407;930:19590">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="h-[19px] relative w-[5px]" data-name="Subtract">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract3} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="32:3408" data-name="标签-常规标签">
                  <div className="h-[19px] relative shrink-0 w-[5px]" data-node-id="I32:3408;930:19585" data-name="Subtract">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract4} />
                  </div>
                  <div className="bg-[#ededed] content-stretch flex h-[19px] items-start p-[2px] relative shrink-0" data-node-id="I32:3408;930:19586">
                    <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[normal] not-italic relative shrink-0 text-[#999] text-[10px] whitespace-nowrap" data-node-id="I32:3408;930:19589">
                      成年期
                    </p>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I32:3408;930:19590">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="h-[19px] relative w-[5px]" data-name="Subtract">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract5} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#fafafa] h-[116px] relative rounded-[16px] shrink-0 w-full" data-node-id="32:3409">
              <p className="[word-break:break-word] absolute font-['PingFang_SC:Regular'] leading-[1.5] left-[16px] not-italic text-[#666] text-[12px] text-justify top-[46px] w-[277px]" data-node-id="32:3410">
                不同性格的Ta，对陪伴感受不同。开心、安心的陪伴会让Ta长得更快；不合拍的互动则会慢一些。别着急，Ta会在每一次陪伴里慢慢长大～
              </p>
              <div className="-translate-x-1/2 absolute content-stretch flex items-center justify-between left-1/2 top-[16px] w-[277px]" data-node-id="32:3411">
                <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-node-id="32:3412">
                  <Icon16PxTipsIcon className="relative shrink-0 size-[16px]" />
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[12px] whitespace-nowrap" data-node-id="32:3414">
                    小Tips
                  </p>
                </div>
                <div className="h-[16px] relative shrink-0 w-[15.999px]" data-node-id="32:3415" data-name="辅助元素">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[20px] items-center left-[16px] top-[573px] w-[343px]" data-node-id="32:3417">
        <div className="bg-white content-stretch flex flex-col gap-[26px] items-start p-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="32:3418">
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="32:3419">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="32:3420">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic relative shrink-0 text-[0px] text-black whitespace-nowrap" data-node-id="32:3421">
                <span className="font-['Babycare_type_TEXT:Semibold'] leading-[1.5] text-[16px]">Ta</span>
                <span className="leading-[1.5] text-[16px]">的性格倾向</span>
              </p>
              <a className="content-stretch cursor-pointer flex items-center relative shrink-0" data-node-id="32:3427">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[12px] text-left whitespace-nowrap" data-node-id="32:3428">
                  性格变化总览
                </p>
                <div className="relative shrink-0 size-[24px]" data-node-id="32:3429" data-name="icon_24px/箭头">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px1} />
                </div>
              </a>
            </div>
            <div className="bg-[#fafafa] content-stretch flex flex-col gap-[24px] items-start pb-[20px] pt-[16px] px-[16px] relative rounded-[16px] shrink-0 w-full" data-node-id="32:3430">
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="32:3431">
                <div className="[word-break:break-word] content-stretch flex h-[37px] items-center justify-between leading-[1.5] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="32:3432">
                  <div className="content-stretch flex flex-col gap-[2px] h-full items-start relative shrink-0 text-[#111]" data-node-id="32:3433">
                    <p className="font-['PingFang_SC:Medium'] relative shrink-0 text-[12px]" data-node-id="32:3434">
                      更爱独处
                    </p>
                    <p className="font-['Babycare_type_TEXT:Semibold'] relative shrink-0 text-[10px]" data-node-id="32:3435">
                      68%
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2px] h-full items-end relative shrink-0 text-[#999]" data-node-id="32:3436">
                    <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[12px]" data-node-id="32:3437">
                      更愿亲近
                    </p>
                    <p className="font-['Babycare_type_TEXT:Semibold'] relative shrink-0 text-[10px]" data-node-id="32:3438">
                      32%
                    </p>
                  </div>
                </div>
                <div className="grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full" data-node-id="32:3439">
                  <div className="bg-[#ffae75] col-1 h-[14px] ml-0 mt-0 relative rounded-[16px] row-1 w-[64.52%]" data-node-id="32:3440" />
                  <div className="bg-[#ffd7ba] col-1 h-[14px] ml-[64.52%] mt-0 relative rounded-[16px] row-1 w-[35.48%]" data-node-id="32:3441" />
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="32:3442">
                <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[1.5] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="32:3443">
                  <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 text-[#999]" data-node-id="32:3444">
                    <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[12px]" data-node-id="32:3445">
                      更淡定
                    </p>
                    <p className="font-['Babycare_type_TEXT:Semibold'] relative shrink-0 text-[10px]" data-node-id="32:3446">
                      10%
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[4px] items-end justify-center relative shrink-0 text-[#111]" data-node-id="32:3447">
                    <p className="font-['PingFang_SC:Medium'] relative shrink-0 text-[12px]" data-node-id="32:3448">
                      更好动
                    </p>
                    <p className="font-['Babycare_type_TEXT:Semibold'] relative shrink-0 text-[10px]" data-node-id="32:3449">
                      90%
                    </p>
                  </div>
                </div>
                <div className="grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full" data-node-id="32:3450">
                  <div className="bg-[#cbe9f3] col-1 h-[14px] ml-0 mt-0 relative rounded-[16px] row-1 w-[10.75%]" data-node-id="32:3451" />
                  <div className="bg-[#96d4e6] col-1 h-[14px] ml-[10.75%] mt-0 relative rounded-[16px] row-1 w-[89.25%]" data-node-id="32:3452" />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="32:3453">
            <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="32:3454">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic relative shrink-0 text-[0px] text-black whitespace-nowrap" data-node-id="32:3455">
                <span className="font-['Babycare_type_TEXT:Semibold'] leading-[1.5] text-[16px]">Ta</span>
                <span className="leading-[1.5] text-[16px]">的成长报告</span>
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-[311px]" data-node-id="32:3461">
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="32:3462">
                <div className="content-stretch flex gap-[12px] items-start pr-[18px] relative shrink-0 w-[311px]" data-node-id="32:3463">
                  <div className="backdrop-blur-[2px] bg-[rgba(255,255,255,0.5)] content-stretch flex gap-[2px] items-center relative rounded-[34px] shrink-0" data-node-id="32:3464" data-name="灵敏分数">
                    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-node-id="32:3465">
                      <div className="relative shrink-0 size-[20px]" data-node-id="32:3466" data-name="灵敏">
                        <div className="absolute inset-[16.67%_5.41%]" data-node-id="I32:3466;1779:16214">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053139643} />
                        </div>
                      </div>
                      <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="32:3467">
                        <p className="leading-[1.5]">灵敏</p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex gap-[2px] items-center leading-[1.5] not-italic relative shrink-0 text-[#96d4e6] whitespace-nowrap" data-node-id="32:3468">
                      <p className="font-['Babycare_type_TEXT:Medium'] relative shrink-0 text-[10px] tracking-[2.3px]" data-node-id="32:3469">
                        +
                      </p>
                      <p className="font-['Babycare_type_TEXT:Semibold'] relative shrink-0 text-[16px] tracking-[3.68px]" data-node-id="32:3470">
                        6
                      </p>
                    </div>
                  </div>
                  <div className="backdrop-blur-[2px] bg-[rgba(255,255,255,0.5)] content-stretch flex gap-[2px] items-center relative rounded-[34px] shrink-0" data-node-id="32:3471" data-name="灵敏分数">
                    <div className="relative shrink-0 size-[20px]" data-node-id="32:3472" data-name="亲和">
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[15px] left-1/2 top-[calc(50%+0.5px)] w-[19px]" data-node-id="I32:3472;1779:16258">
                        <div className="absolute h-[14.002px] left-[1.13px] top-[0.5px] w-[16.731px]" data-node-id="I32:3472;1779:16208">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2053140404} />
                        </div>
                      </div>
                    </div>
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="32:3473">
                      <p className="leading-[1.5]">亲和</p>
                    </div>
                    <p className="[word-break:break-word] font-['Babycare_type_TEXT:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#ffae75] text-[10px] tracking-[2.3px] whitespace-nowrap" data-node-id="32:3474">
                      +
                    </p>
                    <p className="[word-break:break-word] font-['Babycare_type_TEXT:Semibold'] leading-[1.5] not-italic relative shrink-0 text-[#ffae75] text-[16px] tracking-[3.68px] whitespace-nowrap" data-node-id="32:3475">
                      3
                    </p>
                  </div>
                </div>
                <div className="h-[238px] relative shrink-0 w-[293px]" data-node-id="32:3476" data-name="表格">
                  <div className="absolute h-[192.505px] left-[28px] top-[5.5px] w-[283px]" data-node-id="32:3477">
                    <div className="absolute inset-[-0.26%_-0.18%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup2053139627} />
                    </div>
                  </div>
                  <div className="absolute contents inset-[10.5%_0_16.39%_9.56%]" data-node-id="32:3480" data-name="灵敏">
                    <div className="absolute inset-[10.5%_0_16.39%_9.56%]" data-node-id="32:3481" data-name="灵敏曲线">
                      <div className="absolute inset-[-0.57%_-0.38%_0_0]">
                        <img alt="" className="block max-w-none size-full" src={img2} />
                      </div>
                    </div>
                  </div>
                  <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Babycare_type_TEXT:Semibold'] gap-[19px] items-center leading-[0] left-[6px] not-italic text-[#999] text-[12px] text-center top-[3.5px] w-[15px]" data-node-id="32:3486" data-name="纵轴">
                    <div className="flex flex-col justify-center relative shrink-0 whitespace-nowrap" data-node-id="32:3487">
                      <p className="leading-[1.5]">100</p>
                    </div>
                    <div className="flex flex-col justify-center min-w-full relative shrink-0 w-[min-content]" data-node-id="32:3488">
                      <p className="leading-[1.5]">80</p>
                    </div>
                    <div className="flex flex-col justify-center min-w-full relative shrink-0 w-[min-content]" data-node-id="32:3489">
                      <p className="leading-[1.5]">60</p>
                    </div>
                    <div className="flex flex-col justify-center min-w-full relative shrink-0 w-[min-content]" data-node-id="32:3490">
                      <p className="leading-[1.5]">40</p>
                    </div>
                    <div className="flex flex-col justify-center min-w-full relative shrink-0 w-[min-content]" data-node-id="32:3491">
                      <p className="leading-[1.5]">20</p>
                    </div>
                    <div className="flex flex-col justify-center min-w-full relative shrink-0 w-[min-content]" data-node-id="32:3492">
                      <p className="leading-[1.5]">0</p>
                    </div>
                  </div>
                  <div className="absolute content-stretch flex gap-[18px] items-center left-[29px] top-[204.5px]" data-node-id="32:3493" data-name="日期横轴">
                    <div className="[word-break:break-word] content-stretch flex flex-col items-center leading-[1.5] not-italic relative shrink-0 text-[#999] w-[24px]" data-node-id="32:3494">
                      <p className="font-['Babycare_type_TEXT:Semibold'] min-w-full relative shrink-0 text-[12px] text-center w-[min-content]" data-node-id="32:3495">
                        8.2
                      </p>
                      <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[10px] whitespace-nowrap" data-node-id="32:3496">
                        日
                      </p>
                    </div>
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="32:3497">
                      <div className="[word-break:break-word] content-stretch flex flex-col items-center leading-[1.5] not-italic relative shrink-0 text-[#999] w-[24px]" data-node-id="32:3498">
                        <p className="font-['Babycare_type_TEXT:Semibold'] min-w-full relative shrink-0 text-[12px] text-center w-[min-content]" data-node-id="32:3499">
                          8.3
                        </p>
                        <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[10px] whitespace-nowrap" data-node-id="32:3500">
                          一
                        </p>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-center leading-[1.5] not-italic relative shrink-0 text-[#999] w-[24px]" data-node-id="32:3501">
                      <p className="font-['Babycare_type_TEXT:Semibold'] min-w-full relative shrink-0 text-[12px] text-center w-[min-content]" data-node-id="32:3502">
                        8.4
                      </p>
                      <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[10px] whitespace-nowrap" data-node-id="32:3503">
                        二
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-center leading-[1.5] not-italic relative shrink-0 text-[#999] w-[24px]" data-node-id="32:3504">
                      <p className="font-['Babycare_type_TEXT:Semibold'] min-w-full relative shrink-0 text-[12px] text-center w-[min-content]" data-node-id="32:3505">
                        8.5
                      </p>
                      <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[10px] whitespace-nowrap" data-node-id="32:3506">
                        三
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-center leading-[1.5] not-italic relative shrink-0 text-[#999] w-[24px]" data-node-id="32:3507">
                      <p className="font-['Babycare_type_TEXT:Semibold'] min-w-full relative shrink-0 text-[12px] text-center w-[min-content]" data-node-id="32:3508">
                        8.6
                      </p>
                      <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[10px] whitespace-nowrap" data-node-id="32:3509">
                        四
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-center leading-[1.5] not-italic relative shrink-0 text-[#999] w-[24px]" data-node-id="32:3510">
                      <p className="font-['Babycare_type_TEXT:Semibold'] min-w-full relative shrink-0 text-[12px] text-center w-[min-content]" data-node-id="32:3511">
                        8.7
                      </p>
                      <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[10px] whitespace-nowrap" data-node-id="32:3512">
                        五
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-col items-center leading-[1.5] not-italic relative shrink-0 text-[#999] w-[24px]" data-node-id="32:3513">
                      <p className="font-['Babycare_type_TEXT:Semibold'] min-w-full relative shrink-0 text-[12px] text-center w-[min-content]" data-node-id="32:3514">
                        8.8
                      </p>
                      <p className="font-['PingFang_SC:Regular'] relative shrink-0 text-[10px] whitespace-nowrap" data-node-id="32:3515">
                        六
                      </p>
                    </div>
                  </div>
                  <div className="absolute h-[43px] left-[37px] top-[21px] w-[260px]" data-node-id="32:3516">
                    <div className="absolute inset-[-2.33%_-0.38%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup2053140498} />
                    </div>
                  </div>
                  <div className="absolute h-[37px] left-[37px] top-[113px] w-[260px]" data-node-id="32:3524">
                    <div className="absolute inset-[-2.7%_-0.38%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup2053140497} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-[86px] overflow-clip relative shrink-0 w-[311px]" data-node-id="32:3532" data-name="周报">
                <div className="absolute bg-[#fafafa] h-[86px] left-0 rounded-[16px] top-0 w-[311px]" data-node-id="32:3533" />
                <div className="absolute bottom-0 h-[53px] right-0 w-[76.268px]" data-node-id="32:3534">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2116769074} />
                </div>
                <div className="absolute content-stretch flex gap-[8px] items-center left-0 p-[16px] rounded-[8px] top-0 w-[311px]" data-node-id="32:3536">
                  <div className="mix-blend-multiply relative shrink-0 size-[46px]" data-node-id="32:3537" data-name="周报猫猫">
                    <div className="absolute flex h-[46px] items-center justify-center left-[-1px] top-[-2px] w-[49px]" data-node-id="32:3538">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="h-[46px] relative w-[49px]" data-name="image 6346868">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img alt="" className="absolute h-[328.98%] left-[-96.53%] max-w-none top-0 w-[298.82%]" src={imgImage6346868} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-[225px]" data-node-id="32:3539">
                    <p className="[word-break:break-word] font-['FZLanTingHeiS-DB1-GBK:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#7b685a] text-[12px] whitespace-nowrap" data-node-id="32:3540">
                      周报
                    </p>
                    <div className="content-stretch flex items-start relative shrink-0 w-full" data-node-id="32:3541">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['PingFang_SC:Regular'] leading-[0] min-w-px not-italic relative text-[#666] text-[0px]" data-node-id="32:3542">
                        <span className="leading-[1.5] text-[12px]">松果在听到你叫Ta时，更常</span>
                        <span className="font-['PingFang_SC:Medium'] leading-[1.5] text-[#111] text-[12px]">主动靠近</span>
                        <span className="leading-[1.5] text-[12px]">，互动反馈也</span>
                        <span className="font-['PingFang_SC:Medium'] leading-[1.5] text-[#111] text-[12px]">更积极</span>
                        <span className="leading-[1.5] text-[12px]">了～</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic opacity-50 relative shrink-0 text-[#666] text-[10px] text-center w-full" data-node-id="32:3543">
          性格轨迹每日00:00更新，成长周报每周日00:00更新
        </p>
      </div>
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-1/2 top-0 w-[375px]" data-node-id="32:3544" data-name="顶部导航/light/休息时段/单行">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I32:3544;3645:78464">
          <div className="h-[44px] relative shrink-0 w-full" data-node-id="I32:3544;3645:78465" data-name="➤Status Bar">
            <div className="absolute contents right-[24px] top-[17px]" data-node-id="I32:3544;3645:78466" data-name="Battery">
              <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I32:3544;3645:78467" data-name="Border (Stroke)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
              </div>
              <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I32:3544;3645:78468" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I32:3544;3645:78469" data-name="Capacity">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
              </div>
            </div>
            <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I32:3544;3645:78470" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I32:3544;3645:78471" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
            <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I32:3544;3645:78472" data-name="Time Style">
              <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I32:3544;3645:78473" data-name="Time">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I32:3544;3645:78474" data-name="Component 1">
            <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I32:3544;3645:78475">
              <a className="content-stretch cursor-pointer flex items-center relative shrink-0 w-[72px]" data-node-id="I32:3544;3645:78476">
                <Icon24Px className="flex items-center justify-center relative shrink-0" />
              </a>
              <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I32:3544;3645:78478" data-name="Top标题">
                <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I32:3544;3645:78478;3644:78076">
                  Ta的成长档案
                </p>
              </div>
              <a className="content-stretch cursor-pointer flex h-[24px] items-center justify-end relative shrink-0 w-[72px]" data-node-id="I32:3544;3645:78479">
                <div className="overflow-clip relative shrink-0 size-[24px]" data-node-id="I32:3544;3645:78486" data-name="icon_24px/服务功能">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18.965px] left-[calc(50%+0.53px)] top-[calc(50%-0.71px)] w-[18.069px]" data-node-id="I32:3544;3645:78486;3817:77847">
                    <div className="absolute inset-[-1.09%_-4.15%_-3.95%_-4.15%]">
                      <img alt="" className="block max-w-none size-full" src={imgGroup2053140483} />
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
      <Component className="absolute bottom-0 content-stretch flex flex-col items-start left-[-0.5px] w-[375px]" />
    </div>
  );
}
