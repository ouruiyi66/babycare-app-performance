const assetPathPrefix = "https://www.figma.com/api/mcp/asset/62e07678-5beb-404f-a660-9427831c04f0";
const imgSwitchOffLight = `${assetPathPrefix}/68bc2.svg`;
const imgSwitchOnLight = `${assetPathPrefix}/acbe7.svg`;
const imgIcon24Px = `${assetPathPrefix}/dfd2c.svg`;
const imgEllipse2852 = `${assetPathPrefix}/cd0af.png`;
const imgEllipse2853 = `${assetPathPrefix}/635d9.png`;
const imgBorderStroke = `${assetPathPrefix}/ba828.svg`;
const imgCap = `${assetPathPrefix}/6d167.svg`;
const imgCapacity = `${assetPathPrefix}/f24bd.svg`;
const imgWifi = `${assetPathPrefix}/de0b5.svg`;
const imgCellularConnection = `${assetPathPrefix}/5849d.svg`;
const imgTime = `${assetPathPrefix}/23058.svg`;
const imgVector48 = `${assetPathPrefix}/53053.svg`;
const imgVector84 = `${assetPathPrefix}/b6474.svg`;
const imgVector85 = `${assetPathPrefix}/6f543.svg`;
const imgIcon16PxSelect = `${assetPathPrefix}/65d2f.svg`;

type Icon16PxSelectProps = {
  className?: string;
  propSwitch?: boolean;
  propValue?: "light";
};

function Icon16PxSelect({ className, propSwitch = false, propValue = "light" }: Icon16PxSelectProps) {
  const isPropSwitchAndLight = propSwitch && propValue === "light";
  return (
    <div className={className || "relative size-[16px]"} id={isPropSwitchAndLight ? "node-140_44268" : "node-140_44266"}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={isPropSwitchAndLight ? imgSwitchOnLight : imgSwitchOffLight} />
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

export default function Component2() {
  return (
    <div className="bg-white relative size-full" data-node-id="169:63229" data-name="2、选择家庭">
      <div className="absolute bg-[#f7f7f7] h-[812px] left-0 overflow-clip top-0 w-[375px]" data-node-id="169:63230" data-name="1、我的宝宝">
        <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="169:63231" data-name="顶部导航">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I169:63231;3645:78419">
            <div className="h-[44px] relative shrink-0 w-full" data-node-id="I169:63231;3645:78420" data-name="➤Status Bar">
              <div className="absolute contents right-[24px] top-[17px]" data-node-id="I169:63231;3645:78421" data-name="Battery">
                <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I169:63231;3645:78422" data-name="Border (Stroke)">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
                </div>
                <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I169:63231;3645:78423" data-name="Cap">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
                </div>
                <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I169:63231;3645:78424" data-name="Capacity">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
                </div>
              </div>
              <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I169:63231;3645:78425" data-name="Wifi">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
              </div>
              <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I169:63231;3645:78426" data-name="Cellular Connection">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
              </div>
              <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I169:63231;3645:78427" data-name="Time Style">
                <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I169:63231;3645:78428" data-name="Time">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I169:63231;3645:78429" data-name="Component 1">
              <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I169:63231;3645:78430">
                <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I169:63231;3645:78431">
                  <Icon24Px className="flex items-center justify-center relative shrink-0" />
                </div>
                <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I169:63231;3645:78433" data-name="Top标题">
                  <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I169:63231;3645:78433;3644:78076">
                    我的宝宝
                  </p>
                </div>
                <div className="h-[24px] relative shrink-0 w-[72px]" data-node-id="I169:63231;3645:78434" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[16px] top-[108px] w-[343px]" data-node-id="169:63232">
          <div className="bg-white content-stretch flex flex-col items-start px-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="169:63233" data-name="卡片">
            <div className="relative rounded-[12px] shrink-0" data-node-id="169:63234" data-name="list">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63234;619:76519">
                  <div className="content-stretch flex gap-[16px] items-center relative rounded-[12px] shrink-0 w-[311px]" data-node-id="I169:63234;622:80894" data-name="档案/家庭成员">
                    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative" data-node-id="I169:63234;622:80894;625:16695">
                      <div className="overflow-clip relative rounded-[1150px] shrink-0 size-[46px]" data-node-id="I169:63234;622:80894;625:16696" data-name="头像">
                        <div className="absolute contents left-0 top-0" data-node-id="I169:63234;622:80894;625:16696;552:40524">
                          <div className="absolute left-0 size-[46px] top-0" data-node-id="I169:63234;622:80894;625:16696;552:40525">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" height="46" src={imgEllipse2852} width="46" />
                          </div>
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[0] min-w-px not-italic relative" data-node-id="I169:63234;622:80894;625:16697">
                        <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63234;622:80894;625:16698">
                          <p className="leading-[1.5]">兜兜</p>
                        </div>
                        <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center min-w-full relative shrink-0 text-[#999] text-[12px] w-[min-content]" data-node-id="I169:63234;622:80894;625:16699">
                          <p className="leading-[1.5]">女·3个月27天</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63234;622:80894;625:27578">
                      <div className="-scale-y-100 flex-none">
                        <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I169:63234;622:80894;625:27578;475:19904">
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
                  <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63234;619:76526">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector84} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col items-start px-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="169:63235" data-name="卡片">
            <div className="relative rounded-[12px] shrink-0" data-node-id="169:63236" data-name="list">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63236;619:76519">
                  <div className="content-stretch flex gap-[16px] items-center relative rounded-[12px] shrink-0 w-[311px]" data-node-id="I169:63236;622:80894" data-name="档案/家庭成员">
                    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative" data-node-id="I169:63236;622:80894;625:16695">
                      <div className="overflow-clip relative rounded-[1150px] shrink-0 size-[46px]" data-node-id="I169:63236;622:80894;625:16696" data-name="头像">
                        <div className="absolute contents left-0 top-0" data-node-id="I169:63236;622:80894;625:16696;552:40524">
                          <div className="absolute left-0 size-[46px] top-0" data-node-id="I169:63236;622:80894;625:16696;552:40525">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" height="46" src={imgEllipse2853} width="46" />
                          </div>
                        </div>
                      </div>
                      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[0] min-w-px not-italic relative" data-node-id="I169:63236;622:80894;625:16697">
                        <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63236;622:80894;625:16698">
                          <p className="leading-[1.5]">小壳宝</p>
                        </div>
                        <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center min-w-full relative shrink-0 text-[#999] text-[12px] w-[min-content]" data-node-id="I169:63236;622:80894;625:16699">
                          <p className="leading-[1.5]">女·3个月27天</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63236;622:80894;625:27578">
                      <div className="-scale-y-100 flex-none">
                        <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                          <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I169:63236;622:80894;625:27578;475:19904">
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
                  <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63236;619:76526">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector84} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute bottom-0 content-stretch flex flex-col items-start left-1/2 pt-[16px] w-[375px]" data-node-id="169:63237" data-name="底部固定操作区">
          <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-node-id="I169:63237;13:2930">
            <div className="bg-[#2f2f2f] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[10000px] shrink-0 w-[327px]" data-node-id="I169:63237;404:9727" data-name="btn">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#fefbf4] text-[16px] text-center whitespace-nowrap" data-node-id="I169:63237;404:9727;404:9683">
                添加宝宝
              </p>
            </div>
            <div className="h-[34px] relative shrink-0 w-full" data-node-id="I169:63237;13:2934" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
              <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I169:63237;13:2934;1:726" />
            </div>
          </div>
        </div>
        <div className="absolute bg-[red] h-[64px] left-[22px] opacity-20 top-[719px] w-[337px]" data-node-id="169:63238" />
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.6)] h-[812px] left-1/2 top-1/2 w-[375px]" data-node-id="169:63239" />
      <div className="-translate-x-1/2 absolute bg-[#f7f7f7] bottom-0 content-stretch flex flex-col gap-[16px] items-center left-1/2 pt-[20px] rounded-tl-[40px] rounded-tr-[40px] w-[375px]" data-node-id="169:63240" data-name="是否替换设备">
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="169:63241">
          <div className="content-stretch flex gap-[127px] items-center justify-center px-[20px] relative shrink-0 w-full" data-node-id="169:63242">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.4] not-italic relative shrink-0 text-[#111] text-[18px] whitespace-nowrap" data-node-id="169:63244">
              添加宝宝
            </p>
          </div>
          <div className="bg-white content-stretch flex flex-col items-center px-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63245" data-name="不同状态">
            <div className="content-stretch flex items-center pt-[20px] relative rounded-[12px] shrink-0" data-node-id="169:63246" data-name="list">
              <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63246;619:76519">
                <div className="content-stretch flex items-center justify-between relative rounded-[20px] shrink-0 w-[311px]" data-node-id="I169:63246;622:80894" data-name="选项">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I169:63246;622:80894;2846:98329">
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63246;622:80894;2846:98330">
                      <p className="leading-[1.5]">添加到</p>
                    </div>
                    <div className="content-stretch flex items-center justify-center relative rounded-[10000px] shrink-0" data-node-id="I169:63246;622:80894;2846:98331">
                      <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63246;622:80894;2846:98332">
                        <p className="leading-[1.5]">Lio的家庭</p>
                      </div>
                    </div>
                  </div>
                  <Icon16PxSelect className="relative shrink-0 size-[16px]" propSwitch />
                </div>
                <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63246;619:76526">
                  <div className="absolute inset-[-0.25px_0]">
                    <img alt="" className="block max-w-none size-full" src={imgVector85} />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-center pt-[20px] relative rounded-[12px] shrink-0" data-node-id="169:63247" data-name="list">
              <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63247;619:76519">
                <div className="content-stretch flex items-center justify-between relative rounded-[20px] shrink-0 w-[311px]" data-node-id="I169:63247;622:80894" data-name="选项">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I169:63247;622:80894;2846:98329">
                    <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63247;622:80894;2846:98330">
                      <p className="leading-[1.5]">添加到</p>
                    </div>
                    <div className="content-stretch flex items-center justify-center relative rounded-[10000px] shrink-0" data-node-id="I169:63247;622:80894;2846:98331">
                      <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63247;622:80894;2846:98332">
                        <p className="leading-[1.5]">我的宝宝</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="I169:63247;622:80894;2846:98334" data-name="icon_16px/select">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16PxSelect} />
                  </div>
                </div>
                <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63247;619:76526">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector84} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-[375px]" data-node-id="169:63248" data-name="底部固定操作区">
          <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-node-id="I169:63248;13:2930">
            <a className="bg-[#2f2f2f] content-stretch cursor-pointer flex h-[48px] items-center justify-center p-[10px] relative rounded-[10000px] shrink-0 w-[327px]" data-node-id="I169:63248;404:9727" data-name="btn">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#fefbf4] text-[16px] text-center whitespace-nowrap" data-node-id="I169:63248;404:9727;404:9683">
                下一步
              </p>
            </a>
            <div className="h-[34px] relative shrink-0 w-full" data-node-id="I169:63248;13:2934" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
              <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I169:63248;13:2934;1:726" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
