const assetPathPrefix = "https://www.figma.com/api/mcp/asset/ee98ae82-3470-4cdc-b6d7-c25d1e3b81fe";
const imgProperty1On = `${assetPathPrefix}/3ceb0ac996d52a09.svg`;
const imgIcon24Px = `${assetPathPrefix}/9705da71ec965656.svg`;
const imgRectangle346242085 = `${assetPathPrefix}/b2d3faa56cb130cd.png`;
const imgBorderStroke = `${assetPathPrefix}/36c18c42aadd0753.svg`;
const imgCap = `${assetPathPrefix}/e9d6078b87a2f6bc.svg`;
const imgCapacity = `${assetPathPrefix}/e38a07968e25ca7b.svg`;
const imgWifi = `${assetPathPrefix}/4837f4e76e72bb1a.svg`;
const imgCellularConnection = `${assetPathPrefix}/22fb371f2a35ff04.svg`;
const imgTime = `${assetPathPrefix}/a3f96a3383fcab68.svg`;
const imgVector84 = `${assetPathPrefix}/d895e2e5be2b70a0.svg`;
const img = `${assetPathPrefix}/b1afc8f8b3737329.svg`;
const imgVector4392 = `${assetPathPrefix}/2882ae08240409a3.svg`;
const imgSubtract = `${assetPathPrefix}/68f1364b711a042a.svg`;
const imgSubtract1 = `${assetPathPrefix}/7c14b9f84231864f.svg`;
const imgVector48 = `${assetPathPrefix}/95a9fd58bf5f7c39.svg`;

type ComponentProps = {
  className?: string;
  property1?: boolean;
};

function Component({ className, property1 = true }: ComponentProps) {
  return (
    <div className={className || "h-[28px] relative w-[46px]"} data-node-id="1:296">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty1On} />
    </div>
  );
}

function HomeIndicatorOnLight({ className }: { className?: string }) {
  return (
    <div className={className || "h-[34px] relative w-[375px]"} data-node-id="1:1730" data-name="Home Indicator - On Light">
      <div className="-translate-x-1/2 absolute bg-[#333] bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="1:1731" data-name="Rectangle" />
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

export default function Component15() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="100:72778" data-name="15追踪看护-开启安全围栏">
      <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="100:72779" data-name="顶部导航">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I100:72779;3645:78419">
          <div className="h-[44px] relative shrink-0 w-full" data-node-id="I100:72779;3645:78420" data-name="➤Status Bar">
            <div className="absolute contents right-[24px] top-[17px]" data-node-id="I100:72779;3645:78421" data-name="Battery">
              <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I100:72779;3645:78422" data-name="Border (Stroke)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
              </div>
              <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I100:72779;3645:78423" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I100:72779;3645:78424" data-name="Capacity">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
              </div>
            </div>
            <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I100:72779;3645:78425" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I100:72779;3645:78426" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
            <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I100:72779;3645:78427" data-name="Time Style">
              <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I100:72779;3645:78428" data-name="Time">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I100:72779;3645:78429" data-name="Component 1">
            <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I100:72779;3645:78430">
              <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I100:72779;3645:78431">
                <Icon24Px className="flex items-center justify-center relative shrink-0" />
              </div>
              <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I100:72779;3645:78433" data-name="Top标题">
                <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I100:72779;3645:78433;3644:78076">
                  睡眠看护
                </p>
              </div>
              <div className="h-[24px] relative shrink-0 w-[72px]" data-node-id="I100:72779;3645:78434" />
            </div>
          </div>
        </div>
      </div>
      <HomeIndicatorOnLight className="absolute bottom-0 h-[34px] left-0 w-[375px]" />
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[16px] top-[108px] w-[343px]" data-node-id="100:72781">
        <div className="bg-white content-stretch flex flex-col items-start px-[16px] py-[20px] relative rounded-[24px] shrink-0 w-full" data-node-id="100:72782" data-name="卡片">
          <div className="relative rounded-[12px] shrink-0 w-[311px]" data-node-id="100:72783" data-name="开关">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[0] min-w-px not-italic relative" data-node-id="I100:72783;622:80806">
                <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72783;622:80807">
                  <p className="leading-[1.5]">精彩抓拍</p>
                </div>
                <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center min-w-full relative shrink-0 text-[#999] text-[12px] w-[min-content]" data-node-id="I100:72783;622:80808">
                  <p className="leading-[1.5]">开启智能抓拍，生成时光相册</p>
                </div>
              </div>
              <Component className="h-[28px] relative shrink-0 w-[46px]" />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex flex-col gap-[20px] items-start px-[16px] py-[20px] relative rounded-[24px] shrink-0 w-full" data-node-id="100:72784" data-name="卡片">
          <div className="relative rounded-[12px] shrink-0 w-[311px]" data-node-id="100:72785" data-name="开关">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[0] min-w-px not-italic relative" data-node-id="I100:72785;622:80806">
                <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72785;622:80807">
                  <p className="leading-[1.5]">人形跟随</p>
                </div>
                <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center min-w-full relative shrink-0 text-[#999] text-[12px] w-[min-content]" data-node-id="I100:72785;622:80808">
                  <p className="leading-[1.5]">摄像头主动跟随宝宝转动</p>
                </div>
              </div>
              <Component className="h-[28px] relative shrink-0 w-[46px]" />
            </div>
          </div>
          <div className="h-0 relative shrink-0 w-full" data-node-id="100:72786">
            <div className="absolute inset-[-0.25px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector84} />
            </div>
          </div>
          <div className="relative rounded-[12px] shrink-0 w-[311px]" data-node-id="100:72787" data-name="开关">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[0] min-w-px not-italic relative" data-node-id="I100:72787;622:80806">
                <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72787;622:80807">
                  <p className="leading-[1.5]">AI检测框</p>
                </div>
                <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center min-w-full relative shrink-0 text-[#999] text-[12px] w-[min-content]" data-node-id="I100:72787;622:80808">
                  <p className="leading-[1.5]">画面显示宝宝人形检测框</p>
                </div>
              </div>
              <Component className="h-[28px] relative shrink-0 w-[46px]" />
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex flex-col gap-[20px] items-start px-[16px] py-[20px] relative rounded-[24px] shrink-0 w-full" data-node-id="100:72788" data-name="卡片">
          <div className="relative rounded-[12px] shrink-0 w-[311px]" data-node-id="100:72789" data-name="开关">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-center relative size-full">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[0] min-w-px not-italic relative" data-node-id="I100:72789;622:80806">
                <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72789;622:80807">
                  <p className="leading-[1.5]">安全围栏检测</p>
                </div>
                <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center min-w-full relative shrink-0 text-[#999] text-[12px] w-[min-content]" data-node-id="I100:72789;622:80808">
                  <p className="leading-[1.5]">宝宝靠近围栏边缘时记录视频并提醒</p>
                </div>
              </div>
              <div className="h-[28px] relative shrink-0 w-[46px]" data-node-id="I100:72789;622:80809" data-name="开关">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
              </div>
            </div>
          </div>
          <div className="h-0 relative shrink-0 w-full" data-node-id="100:72790">
            <div className="absolute inset-[-0.25px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector84} />
            </div>
          </div>
          <div className="relative shrink-0" data-node-id="100:72791">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="100:72792" data-name="list内容">
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72792;622:80875">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72792;622:80876">
                    安全围栏区域
                  </p>
                </div>
                <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72792;622:80877">
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[14px] whitespace-nowrap" data-node-id="I100:72792;622:80878">
                    已设置
                  </p>
                </div>
              </div>
              <div className="h-[175px] overflow-clip relative rounded-[16px] shrink-0 w-[311px]" data-node-id="100:72793">
                <div className="absolute h-[175px] left-0 top-0 w-[311px]" data-node-id="100:72794">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute left-0 max-w-none size-full top-[-0.13%]" src={imgRectangle346242085} />
                  </div>
                </div>
                <div className="absolute bg-black h-[175px] left-0 opacity-30 rounded-[16px] top-0 w-[311px]" data-node-id="100:72795" />
                <div className="absolute flex h-[94.365px] items-center justify-center left-[11px] top-[59.91px] w-[141.621px]" data-node-id="100:72796">
                  <div className="flex-none rotate-[-4.49deg]">
                    <div className="h-[84.017px] relative w-[135.458px]">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector4392} />
                    </div>
                  </div>
                </div>
                <div className="absolute backdrop-blur-[2px] content-stretch flex items-start left-[52px] top-[92px]" data-node-id="100:72797" data-name="标签-身份标签">
                  <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I100:72797;6339:99156" data-name="标签-身份标签">
                    <div className="h-[19px] relative shrink-0 w-[5px]" data-node-id="I100:72797;6339:99156;1115:43483" data-name="Subtract">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract} />
                    </div>
                    <div className="bg-[#00000066] content-stretch flex h-[19px] items-center justify-center px-[2px] py-[4px] relative shrink-0" data-node-id="I100:72797;6339:99156;1115:43484">
                      <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I100:72797;6339:99156;1115:43485">
                        区域一
                      </p>
                    </div>
                    <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72797;6339:99156;1115:43486">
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
          <div className="h-0 relative shrink-0 w-full" data-node-id="100:72798">
            <div className="absolute inset-[-0.25px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector84} />
            </div>
          </div>
          <div className="relative shrink-0 w-[311px]" data-node-id="100:72799" data-name="list内容">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72799;622:80875">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72799;622:80876">
                  提醒时间段
                </p>
              </div>
              <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72799;622:80877">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[14px] whitespace-nowrap" data-node-id="I100:72799;622:80878">
                  08:00-18:00
                </p>
                <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72799;625:27108">
                  <div className="-scale-y-100 flex-none">
                    <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72799;625:27108;475:19904">
                        <div className="-scale-y-100 flex-none rotate-180">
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
        </div>
      </div>
    </div>
  );
}
