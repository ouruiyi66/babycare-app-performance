const assetPathPrefix = "https://www.figma.com/api/mcp/asset/d51655fe-eb64-418c-be5d-c4f8403ada5e";
const imgIcon24Px = `${assetPathPrefix}/dfd2c.svg`;
const imgVector48 = `${assetPathPrefix}/53053.svg`;
const imgVector84 = `${assetPathPrefix}/b6474.svg`;
const imgVector49 = `${assetPathPrefix}/b52aa.svg`;
const imgVector85 = `${assetPathPrefix}/6f543.svg`;
const imgVector50 = `${assetPathPrefix}/03996.svg`;
const imgBorderStroke = `${assetPathPrefix}/f37de.svg`;
const imgCap = `${assetPathPrefix}/698e2.svg`;
const imgCapacity = `${assetPathPrefix}/b47f6.svg`;
const imgWifi = `${assetPathPrefix}/652c8.svg`;
const imgCellularConnection = `${assetPathPrefix}/227bd.svg`;
const imgTime = `${assetPathPrefix}/85b5f.svg`;

function Icon24Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1:124" data-name="icon_24px/箭头">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
    </div>
  );
}

type ComponentProps = {
  className?: string;
  property1?: "无btn";
  propValue?: "light";
  satus?: "defalt";
};

function Component({ className, property1 = "无btn", propValue = "light", satus = "defalt" }: ComponentProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start relative w-[375px]"} data-node-id="52:9964">
      <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="52:9965">
        <div className="h-[34px] relative shrink-0 w-full" data-node-id="52:9966" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
          <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I52:9966;1:726" />
        </div>
      </div>
    </div>
  );
}

type tabProps = {
  className?: string;
  property1?: "选中";
};

function DeviceFilterTab({ className, property1 = "选中" }: tabProps) {
  return (
    <div className={className || "backdrop-blur-[5px] bg-[#2f2f2f] content-stretch flex h-[32px] items-center justify-center px-[12px] py-[4px] relative rounded-[16px]"} data-node-id="140:44446">
      <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="140:44447">
        设备连接与管理
      </p>
    </div>
  );
}

export default function Component2() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="169:63596" data-name="2、单设备帮助列表">
      <div className="absolute content-stretch flex flex-col gap-[32px] items-center left-0 top-[108px] w-[375px]" data-node-id="169:63597">
        <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0" data-node-id="169:63598">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63599">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63599;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I169:63599;619:78108">
                使用指南
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0" data-node-id="169:63600" data-name="卡片">
            <div className="bg-white content-stretch flex flex-col items-start px-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63601" data-name="list">
              <div className="content-stretch flex items-center pt-[20px] relative rounded-[12px] shrink-0" data-node-id="169:63602" data-name="list">
                <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63602;619:76519">
                  <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I169:63602;622:80894" data-name="list内容">
                    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63602;622:80894;622:80875">
                      <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63602;622:80894;622:80876">
                        AI智能玩具猫设备电子手册
                      </p>
                    </div>
                    <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I169:63602;622:80894;622:80877">
                      <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63602;622:80894;625:27108">
                        <div className="-scale-y-100 flex-none">
                          <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                            <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I169:63602;622:80894;625:27108;475:19904">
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
                  <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63602;619:76526">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector84} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="169:63604">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63605">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63605;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I169:63605;619:78108">
                常见问题
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="169:63606">
            <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0" data-node-id="169:63607" data-name="卡片">
              <div className="bg-white content-stretch flex flex-col gap-[8px] items-start pt-[20px] px-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63608" data-name="list">
                <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="169:63609">
                  <DeviceFilterTab className="backdrop-blur-[5px] bg-[#2f2f2f] content-stretch flex h-[32px] items-center justify-center px-[12px] py-[4px] relative rounded-[16px] shrink-0" />
                  <div className="bg-[#fafafa] content-stretch flex h-[32px] items-center justify-center px-[12px] py-[4px] relative rounded-[16px] shrink-0" data-node-id="169:63611" data-name="Component 69">
                    <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63611;3935:48063">
                      互动与控制
                    </p>
                  </div>
                  <div className="bg-[#fafafa] content-stretch flex h-[32px] items-center justify-center px-[12px] py-[4px] relative rounded-[16px] shrink-0" data-node-id="169:63612" data-name="Component 70">
                    <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63612;3935:48063">
                      成长与记录
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="169:63613">
                  <div className="bg-white content-stretch flex items-center pt-[20px] relative rounded-[12px] shrink-0" data-node-id="169:63614" data-name="list">
                    <a className="content-stretch cursor-pointer flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63614;619:76519">
                      <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[311px]" data-node-id="I169:63614;622:80894" data-name="list内容">
                        <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="I169:63614;622:80894;3736:22901">
                          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63614;622:80894;3736:22893">
                            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] text-left whitespace-nowrap" data-node-id="I169:63614;622:80894;3736:22894">
                              如何添加AI智能玩具猫？
                            </p>
                          </div>
                          <div className="flex h-[16px] items-center justify-center relative shrink-0 w-[19px]" data-node-id="I169:63614;622:80894;3736:22895">
                            <div className="flex-none rotate-90">
                              <div className="content-stretch flex items-center justify-end pt-[3px] relative">
                                <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63614;622:80894;3736:22896">
                                  <div className="-scale-y-100 flex-none">
                                    <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                                      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I169:63614;622:80894;3736:22896;573:65993">
                                        <div className="-scale-y-100 flex-none">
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
                            </div>
                          </div>
                        </div>
                        <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[12px] text-left w-[311px]" data-node-id="I169:63614;622:80894;3736:22902">
                          <p className="leading-[1.5]">在设备首页点击“+”，选择AI智能玩具猫，按提示完成设备准备和搜索</p>
                        </div>
                      </div>
                      <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63614;619:76526">
                        <div className="absolute inset-[-0.25px_0]">
                          <img alt="" className="block max-w-none size-full" src={imgVector85} />
                        </div>
                      </div>
                    </a>
                  </div>
                  <div className="content-stretch flex items-center pt-[20px] relative rounded-[12px] shrink-0" data-node-id="169:63615" data-name="list">
                    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63615;619:76519">
                      <div className="content-stretch flex items-start justify-between relative shrink-0 w-[311px]" data-node-id="I169:63615;622:80894" data-name="list内容">
                        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63615;622:80894;3054:115559">
                          <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63615;622:80894;3054:115560">
                            如何更换已绑定设备的网络配置？
                          </p>
                        </div>
                        <div className="content-stretch flex items-center justify-end pt-[3px] relative shrink-0" data-node-id="I169:63615;622:80894;3054:115561">
                          <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63615;622:80894;3054:115563">
                            <div className="-scale-y-100 flex-none">
                              <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[5px] items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-0.5px)] w-[11px]" data-node-id="I169:63615;622:80894;3054:115563;625:28034">
                                  <div className="-scale-y-100 flex-none rotate-90">
                                    <div className="h-[11px] relative w-[5px]">
                                      <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                                        <img alt="" className="block max-w-none size-full" src={imgVector50} />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63615;619:76526">
                        <div className="absolute inset-[-0.25px_0]">
                          <img alt="" className="block max-w-none size-full" src={imgVector85} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center pt-[20px] relative rounded-[12px] shrink-0" data-node-id="169:63616" data-name="list">
                    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63616;619:76519">
                      <div className="content-stretch flex items-start justify-between relative shrink-0 w-[311px]" data-node-id="I169:63616;622:80894" data-name="list内容">
                        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63616;622:80894;3054:115559">
                          <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63616;622:80894;3054:115560">
                            看护器与APP连接失败，怎么办？
                          </p>
                        </div>
                        <div className="content-stretch flex items-center justify-end pt-[3px] relative shrink-0" data-node-id="I169:63616;622:80894;3054:115561">
                          <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63616;622:80894;3054:115563">
                            <div className="-scale-y-100 flex-none">
                              <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[5px] items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-0.5px)] w-[11px]" data-node-id="I169:63616;622:80894;3054:115563;625:28034">
                                  <div className="-scale-y-100 flex-none rotate-90">
                                    <div className="h-[11px] relative w-[5px]">
                                      <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                                        <img alt="" className="block max-w-none size-full" src={imgVector50} />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63616;619:76526">
                        <div className="absolute inset-[-0.25px_0]">
                          <img alt="" className="block max-w-none size-full" src={imgVector85} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center pt-[20px] relative rounded-[12px] shrink-0" data-node-id="169:63617" data-name="list">
                    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63617;619:76519">
                      <div className="content-stretch flex items-start justify-between relative shrink-0 w-[311px]" data-node-id="I169:63617;622:80894" data-name="list内容">
                        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63617;622:80894;3054:115559">
                          <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63617;622:80894;3054:115560">
                            开启休息时段后，AI智能玩具猫还能互动吗？
                          </p>
                        </div>
                        <div className="content-stretch flex items-center justify-end pt-[3px] relative shrink-0" data-node-id="I169:63617;622:80894;3054:115561">
                          <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63617;622:80894;3054:115563">
                            <div className="-scale-y-100 flex-none">
                              <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[5px] items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-0.5px)] w-[11px]" data-node-id="I169:63617;622:80894;3054:115563;625:28034">
                                  <div className="-scale-y-100 flex-none rotate-90">
                                    <div className="h-[11px] relative w-[5px]">
                                      <div className="absolute inset-[-3.67%_-8.88%_-3.67%_-4.97%]">
                                        <img alt="" className="block max-w-none size-full" src={imgVector50} />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63617;619:76526">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector84} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Component className="absolute bottom-0 content-stretch flex flex-col items-start left-[-0.07px] w-[375px]" />
      <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="169:63620" data-name="顶部导航">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I169:63620;1557:42605">
          <div className="h-[44px] relative shrink-0 w-full" data-node-id="I169:63620;1557:39369" data-name="➤Status Bar">
            <div className="absolute contents right-[24px] top-[17px]" data-node-id="I169:63620;1557:39370" data-name="Battery">
              <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I169:63620;1557:39371" data-name="Border (Stroke)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
              </div>
              <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I169:63620;1557:39372" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I169:63620;1557:39373" data-name="Capacity">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
              </div>
            </div>
            <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I169:63620;1557:39374" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I169:63620;1557:39375" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
            <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I169:63620;1557:39376" data-name="Time Style">
              <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I169:63620;1557:39377" data-name="Time">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I169:63620;134:6502" data-name="Component 1">
            <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I169:63620;1823:38417">
              <a className="content-stretch cursor-pointer flex items-center relative shrink-0 w-[72px]" data-node-id="I169:63620;1823:37912">
                <Icon24Px className="flex items-center justify-center relative shrink-0" />
              </a>
              <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I169:63620;573:66889" data-name="Top标题">
                <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I169:63620;573:66889;573:66803">{`帮助Q&A`}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
