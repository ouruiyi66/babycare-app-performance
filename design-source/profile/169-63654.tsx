const assetPathPrefix = "https://www.figma.com/api/mcp/asset/18633dfe-ecd4-4307-b510-26bc33f74818";
const imgIcon24Px = `${assetPathPrefix}/dfd2c.svg`;
const img = `${assetPathPrefix}/5250f.png`;
const img1 = `${assetPathPrefix}/3fb59.png`;
const img3 = `${assetPathPrefix}/34e02.png`;
const imgBorderStroke = `${assetPathPrefix}/f37de.svg`;
const imgCap = `${assetPathPrefix}/698e2.svg`;
const imgCapacity = `${assetPathPrefix}/b47f6.svg`;
const imgWifi = `${assetPathPrefix}/652c8.svg`;
const imgCellularConnection = `${assetPathPrefix}/227bd.svg`;
const imgTime = `${assetPathPrefix}/85b5f.svg`;
const img2 = `${assetPathPrefix}/bc650.svg`;
const imgVector = `${assetPathPrefix}/10b3a.svg`;
const imgVector48 = `${assetPathPrefix}/03996.svg`;
const imgVector84 = `${assetPathPrefix}/6f543.svg`;
const imgVector85 = `${assetPathPrefix}/f4fcc.svg`;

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

function Icon24Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1:124" data-name="icon_24px/箭头">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
    </div>
  );
}

export default function Component1() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="169:63654" data-name="1、帮助中心">
      <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="169:63655" data-name="顶部导航">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I169:63655;1557:42605">
          <div className="h-[44px] relative shrink-0 w-full" data-node-id="I169:63655;1557:39369" data-name="➤Status Bar">
            <div className="absolute contents right-[24px] top-[17px]" data-node-id="I169:63655;1557:39370" data-name="Battery">
              <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I169:63655;1557:39371" data-name="Border (Stroke)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
              </div>
              <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I169:63655;1557:39372" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I169:63655;1557:39373" data-name="Capacity">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
              </div>
            </div>
            <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I169:63655;1557:39374" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I169:63655;1557:39375" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
            <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I169:63655;1557:39376" data-name="Time Style">
              <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I169:63655;1557:39377" data-name="Time">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I169:63655;134:6502" data-name="Component 1">
            <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I169:63655;1823:38417">
              <a className="content-stretch cursor-pointer flex items-center relative shrink-0 w-[72px]" data-node-id="I169:63655;1823:37912">
                <Icon24Px className="flex items-center justify-center relative shrink-0" />
              </a>
              <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I169:63655;573:66889" data-name="Top标题">
                <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I169:63655;573:66889;573:66803">{`帮助Q&A`}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[20px] items-center left-0 top-[108px] w-[375px]" data-node-id="169:63656">
        <a className="content-stretch cursor-pointer flex flex-col gap-[12px] items-center overflow-clip relative rounded-[24px] shrink-0" data-node-id="169:63657" data-name="Search_input">
          <div className="bg-white content-stretch flex flex-col items-start px-[16px] relative shrink-0 w-[343px]" data-node-id="I169:63657;625:28417" data-name="list">
            <div className="bg-white content-stretch flex items-start justify-between py-[16px] relative rounded-[12px] shrink-0 w-full" data-node-id="I169:63657;625:28418" data-name="list3">
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63657;625:28419">
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="I169:63657;625:28420" data-name="list内容">
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63657;625:28422">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I169:63657;625:28423">
                      <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] text-left whitespace-nowrap" data-node-id="I169:63657;625:28425">
                        如何添加猫
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center relative shrink-0" data-node-id="I169:63657;625:28429">
                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I169:63657;4849:165156">
                      <div className="bg-[#ededed] h-[21px] relative shrink-0 w-px" data-node-id="I169:63657;625:28430" />
                      <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[14px] text-left whitespace-nowrap" data-node-id="I169:63657;625:28431">
                        搜索
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </a>
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0" data-node-id="169:63658">
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="169:63659">
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63660">
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63660;619:78107">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I169:63660;619:78108">
                  我的设备
                </p>
              </div>
            </div>
            <div className="bg-white content-stretch flex flex-col items-center justify-center overflow-clip px-[16px] py-[20px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63661" data-name="扫描到2台以上设备">
              <div className="content-stretch flex gap-[13px] items-center relative shrink-0" data-node-id="169:63662">
                <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[95px]" data-node-id="169:63663">
                  <div className="relative shrink-0 size-[68px]" data-node-id="169:63664" data-name="产品-图片">
                    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[53.802px] left-[calc(50%-0.37px)] top-[calc(50%-0.75px)] w-[36.756px]" data-node-id="I169:63664;4128:108074" data-name="看护器">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img alt="" className="absolute h-[115.53%] left-[-11.59%] max-w-none top-[-5.99%] w-[121.74%]" src={img} />
                      </div>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] min-w-full not-italic overflow-hidden relative shrink-0 text-[#111] text-[12px] text-center text-ellipsis w-[min-content] whitespace-nowrap" data-node-id="169:63665">
                    智能婴儿看护器
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[95px]" data-node-id="169:63666">
                  <div className="relative shrink-0 size-[68px]" data-node-id="169:63667" data-name="产品-图片">
                    <div className="absolute flex h-[58.286px] items-center justify-center left-[11.96px] top-[4.48px] w-[44.835px]" data-node-id="I169:63667;4128:106623">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="h-[58.286px] relative w-[44.835px]" data-name="猫">
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <img alt="" className="absolute h-[149.51%] left-[-24.29%] max-w-none top-[-25.3%] w-[145.71%]" src={img1} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] min-w-full not-italic overflow-hidden relative shrink-0 text-[#111] text-[12px] text-center text-ellipsis w-[min-content] whitespace-nowrap" data-node-id="169:63668">
                    AI智能玩具猫
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-[95px]" data-node-id="169:63669">
                  <div className="relative shrink-0 size-[68px]" data-node-id="169:63670" data-name="产品-图片">
                    <div className="absolute contents left-[8.97px] top-[5.98px]" data-node-id="I169:63670;4128:106945" data-name="座椅">
                      <div className="absolute flex h-[72.13px] items-center justify-center left-[-2.93px] top-[-8.81px] w-[75.154px]" data-node-id="I169:63670;4128:106947">
                        <div className="flex-none rotate-[1.92deg]">
                          <div className="h-[69.731px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[11.896px_14.785px] mask-size-[49.844px_56.043px] relative w-[72.861px]" style={{ maskImage: `url("${img2}")` }} data-name="汽座 2">
                            <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={img3} />
                          </div>
                        </div>
                      </div>
                      <div className="absolute flex inset-[17.76%_41.04%_78.62%_55.77%] items-center justify-center" data-node-id="I169:63670;4128:106948" style={{ containerType: "size" }}>
                        <div className="flex-none h-[hypot(-5.04616cqw,85.1871cqh)] rotate-10 skew-x-7 w-[hypot(94.9538cqw,14.8129cqh)]">
                          <div className="mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-28.953px_-6.098px] mask-size-[49.844px_56.043px] relative size-full" style={{ maskImage: `url("${img2}")` }} data-name="Vector">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] min-w-full not-italic overflow-hidden relative shrink-0 text-[#111] text-[12px] text-center text-ellipsis w-[min-content] whitespace-nowrap" data-node-id="169:63671">
                    儿童安全汽座
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-node-id="169:63672">
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63673">
              <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63673;619:78107">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I169:63673;619:78108">
                  更多帮助
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="169:63674">
              <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0" data-node-id="169:63675" data-name="卡片">
                <div className="bg-white content-stretch flex flex-col gap-[8px] items-start pt-[20px] px-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63676" data-name="list">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="169:63677">
                    <div className="backdrop-blur-[5px] bg-[#2f2f2f] content-stretch flex h-[32px] items-center justify-center px-[12px] py-[4px] relative rounded-[16px] shrink-0" data-node-id="169:63678" data-name="常见问题tab">
                      <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="I169:63678;3935:48061">
                        设备管理
                      </p>
                    </div>
                    <div className="bg-[#fafafa] content-stretch flex h-[32px] items-center justify-center px-[12px] py-[4px] relative rounded-[16px] shrink-0" data-node-id="169:63679" data-name="Component 69">
                      <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63679;3935:48063">
                        账号管理
                      </p>
                    </div>
                    <div className="bg-[#fafafa] content-stretch flex h-[32px] items-center justify-center px-[12px] py-[4px] relative rounded-[16px] shrink-0" data-node-id="169:63680" data-name="Component 70">
                      <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63680;3935:48063">
                        售后服务
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="169:63681">
                    <div className="bg-white content-stretch flex items-center pt-[20px] relative rounded-[12px] shrink-0" data-node-id="169:63682" data-name="list">
                      <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63682;619:76519">
                        <div className="content-stretch flex items-start justify-between relative shrink-0 w-[311px]" data-node-id="I169:63682;622:80894" data-name="list内容">
                          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63682;622:80894;3054:115559">
                            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63682;622:80894;3054:115560">
                              如何添加新设备？
                            </p>
                          </div>
                          <div className="content-stretch flex items-center justify-end pt-[3px] relative shrink-0" data-node-id="I169:63682;622:80894;3054:115561">
                            <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63682;622:80894;3054:115563">
                              <div className="-scale-y-100 flex-none">
                                <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                                  <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[5px] items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-0.5px)] w-[11px]" data-node-id="I169:63682;622:80894;3054:115563;625:28034">
                                    <div className="-scale-y-100 flex-none rotate-90">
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
                        <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63682;619:76526">
                          <div className="absolute inset-[-0.25px_0]">
                            <img alt="" className="block max-w-none size-full" src={imgVector84} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex items-center pt-[20px] relative rounded-[12px] shrink-0" data-node-id="169:63683" data-name="list">
                      <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63683;619:76519">
                        <div className="content-stretch flex items-start justify-between relative shrink-0 w-[311px]" data-node-id="I169:63683;622:80894" data-name="list内容">
                          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63683;622:80894;3054:115559">
                            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63683;622:80894;3054:115560">
                              如何将设备共享给别人？
                            </p>
                          </div>
                          <div className="content-stretch flex items-center justify-end pt-[3px] relative shrink-0" data-node-id="I169:63683;622:80894;3054:115561">
                            <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63683;622:80894;3054:115563">
                              <div className="-scale-y-100 flex-none">
                                <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                                  <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[5px] items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-0.5px)] w-[11px]" data-node-id="I169:63683;622:80894;3054:115563;625:28034">
                                    <div className="-scale-y-100 flex-none rotate-90">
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
                        <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63683;619:76526">
                          <div className="absolute inset-[-0.25px_0]">
                            <img alt="" className="block max-w-none size-full" src={imgVector84} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex items-center pt-[20px] relative rounded-[12px] shrink-0" data-node-id="169:63684" data-name="list">
                      <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63684;619:76519">
                        <div className="content-stretch flex items-start justify-between relative shrink-0 w-[311px]" data-node-id="I169:63684;622:80894" data-name="list内容">
                          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63684;622:80894;3054:115559">
                            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63684;622:80894;3054:115560">
                              搜索不到设备怎么办？
                            </p>
                          </div>
                          <div className="content-stretch flex items-center justify-end pt-[3px] relative shrink-0" data-node-id="I169:63684;622:80894;3054:115561">
                            <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63684;622:80894;3054:115563">
                              <div className="-scale-y-100 flex-none">
                                <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                                  <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[5px] items-center justify-center left-[calc(50%+0.5px)] top-[calc(50%-0.5px)] w-[11px]" data-node-id="I169:63684;622:80894;3054:115563;625:28034">
                                    <div className="-scale-y-100 flex-none rotate-90">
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
                        <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63684;619:76526">
                          <div className="absolute inset-[-0.25px_0]">
                            <img alt="" className="block max-w-none size-full" src={imgVector85} />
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
      <Component className="-translate-x-1/2 absolute bottom-0 content-stretch flex flex-col items-start left-1/2 w-[375px]" />
    </div>
  );
}
