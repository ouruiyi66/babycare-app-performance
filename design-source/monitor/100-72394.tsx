const assetPathPrefix = "https://www.figma.com/api/mcp/asset/4271dc7d-3504-47fc-b439-fdc2801b21fe";
const imgIcon24Px = `${assetPathPrefix}/9705da71ec965656.svg`;
const imgBorderStroke = `${assetPathPrefix}/36c18c42aadd0753.svg`;
const imgCap = `${assetPathPrefix}/e9d6078b87a2f6bc.svg`;
const imgCapacity = `${assetPathPrefix}/e38a07968e25ca7b.svg`;
const imgWifi = `${assetPathPrefix}/4837f4e76e72bb1a.svg`;
const imgCellularConnection = `${assetPathPrefix}/22fb371f2a35ff04.svg`;
const imgTime = `${assetPathPrefix}/a3f96a3383fcab68.svg`;
const imgVector48 = `${assetPathPrefix}/95a9fd58bf5f7c39.svg`;
const imgVector84 = `${assetPathPrefix}/d895e2e5be2b70a0.svg`;
const imgVector85 = `${assetPathPrefix}/b108071fd95aba31.svg`;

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

export default function Component1() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="100:72394" data-name="1设备管理">
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-0 top-0 w-[375px]" data-node-id="100:72395">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[375px]" data-node-id="100:72396" data-name="顶部导航">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I100:72396;3645:78419">
            <div className="h-[44px] relative shrink-0 w-full" data-node-id="I100:72396;3645:78420" data-name="➤Status Bar">
              <div className="absolute contents right-[24px] top-[17px]" data-node-id="I100:72396;3645:78421" data-name="Battery">
                <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I100:72396;3645:78422" data-name="Border (Stroke)">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
                </div>
                <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I100:72396;3645:78423" data-name="Cap">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
                </div>
                <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I100:72396;3645:78424" data-name="Capacity">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
                </div>
              </div>
              <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I100:72396;3645:78425" data-name="Wifi">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
              </div>
              <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I100:72396;3645:78426" data-name="Cellular Connection">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
              </div>
              <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I100:72396;3645:78427" data-name="Time Style">
                <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I100:72396;3645:78428" data-name="Time">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I100:72396;3645:78429" data-name="Component 1">
              <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I100:72396;3645:78430">
                <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I100:72396;3645:78431">
                  <Icon24Px className="flex items-center justify-center relative shrink-0" />
                </div>
                <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I100:72396;3645:78433" data-name="Top标题">
                  <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I100:72396;3645:78433;3644:78076">
                    设置
                  </p>
                </div>
                <div className="h-[24px] relative shrink-0 w-[72px]" data-node-id="I100:72396;3645:78434" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-node-id="100:72397">
          <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-node-id="100:72398">
            <div className="bg-white content-stretch flex flex-col items-start px-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="100:72399" data-name="卡片">
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72400" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72400;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72400;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72400;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72400;622:80894;622:80876">
                          设备名称
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72400;622:80894;622:80877">
                        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[14px] whitespace-nowrap" data-node-id="I100:72400;622:80894;622:80878">
                          智能婴儿看护器
                        </p>
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72400;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72400;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72400;619:76526">
                      <div className="absolute inset-[-0.25px_0]">
                        <img alt="" className="block max-w-none size-full" src={imgVector84} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72401" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72401;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72401;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72401;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72401;622:80894;622:80876">
                          关联宝宝
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72401;622:80894;622:80877">
                        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[14px] whitespace-nowrap" data-node-id="I100:72401;622:80894;622:80878">
                          兜兜
                        </p>
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72401;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72401;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72401;619:76526">
                      <div className="absolute inset-[-0.25px_0]">
                        <img alt="" className="block max-w-none size-full" src={imgVector84} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72402" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72402;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72402;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72402;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72402;622:80894;622:80876">
                          设备共享
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72402;622:80894;622:80877">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72402;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72402;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72402;619:76526">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector85} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white content-stretch flex flex-col items-start px-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="100:72403" data-name="卡片">
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72404" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72404;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72404;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72404;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72404;622:80894;622:80876">
                          AI智能看护
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72404;622:80894;622:80877">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72404;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72404;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72404;619:76526">
                      <div className="absolute inset-[-0.25px_0]">
                        <img alt="" className="block max-w-none size-full" src={imgVector84} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72405" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72405;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72405;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72405;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72405;622:80894;622:80876">
                          隐私保护
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72405;622:80894;622:80877">
                        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[14px] whitespace-nowrap" data-node-id="I100:72405;622:80894;622:80878">
                          已开启
                        </p>
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72405;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72405;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72405;619:76526">
                      <div className="absolute inset-[-0.25px_0]">
                        <img alt="" className="block max-w-none size-full" src={imgVector84} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72406" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72406;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72406;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72406;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72406;622:80894;622:80876">
                          告警联系人
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72406;622:80894;622:80877">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72406;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72406;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72406;619:76526">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector85} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72407" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72407;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72407;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72407;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72407;622:80894;622:80876">
                          消息通知
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72407;622:80894;622:80877">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72407;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72407;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72407;619:76526">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector85} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72408" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72408;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72408;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72408;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72408;622:80894;622:80876">
                          访问记录
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72408;622:80894;622:80877">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72408;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72408;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72408;619:76526">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector85} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white content-stretch flex flex-col items-start px-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="100:72409" data-name="卡片">
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72410" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72410;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72410;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72410;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72410;622:80894;622:80876">
                          摄像机设置
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72410;622:80894;622:80877">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72410;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72410;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72410;619:76526">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector85} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72411" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72411;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72411;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72411;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72411;622:80894;622:80876">
                          设备音量
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72411;622:80894;622:80877">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72411;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72411;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72411;619:76526">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector85} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white content-stretch flex flex-col items-start px-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="100:72412" data-name="卡片">
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72413" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72413;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72413;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72413;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72413;622:80894;622:80876">
                          储存卡管理
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72413;622:80894;622:80877">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72413;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72413;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72413;619:76526">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector85} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72414" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72414;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72414;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72414;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72414;622:80894;622:80876">
                          云储存
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72414;622:80894;622:80877">
                        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[14px] whitespace-nowrap" data-node-id="I100:72414;622:80894;622:80878">
                          已开通
                        </p>
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72414;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72414;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72414;619:76526">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector85} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white content-stretch flex flex-col items-start px-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="100:72415" data-name="卡片">
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72416" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72416;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72416;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72416;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72416;622:80894;622:80876">
                          网络设置
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72416;622:80894;622:80877">
                        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[0] not-italic relative shrink-0 text-[#999] text-[0px] whitespace-nowrap" data-node-id="I100:72416;622:80894;622:80878">
                          <span className="leading-[1.5] text-[14px]">WiFi·</span>
                          <span className="leading-[1.5] text-[14px]">已连接</span>
                        </p>
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72416;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72416;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72416;619:76526">
                      <div className="absolute inset-[-0.25px_0]">
                        <img alt="" className="block max-w-none size-full" src={imgVector84} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72417" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72417;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72417;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72417;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72417;622:80894;622:80876">
                          固件版本
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72417;622:80894;622:80877">
                        <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[14px] whitespace-nowrap" data-node-id="I100:72417;622:80894;622:80878">
                          V2.6.1
                        </p>
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72417;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72417;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72417;619:76526">
                      <div className="absolute inset-[-0.25px_0]">
                        <img alt="" className="block max-w-none size-full" src={imgVector84} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72418" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72418;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72418;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72418;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72418;622:80894;622:80876">
                          重启设备
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72418;622:80894;622:80877">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72418;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72418;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72418;619:76526">
                      <div className="absolute inset-[-0.25px_0]">
                        <img alt="" className="block max-w-none size-full" src={imgVector84} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72419" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72419;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72419;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72419;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72419;622:80894;622:80876">
                          设备信息
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72419;622:80894;622:80877">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72419;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72419;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72419;619:76526">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector85} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white content-stretch flex flex-col items-start px-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="100:72420" data-name="卡片">
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72421" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72421;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72421;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72421;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[0px] whitespace-nowrap" data-node-id="I100:72421;622:80894;622:80876">
                          <span className="leading-[1.5] text-[14px]">帮助</span>
                          <span className="font-['Babycare_type_TEXT:Semibold'] leading-[1.5] text-[14px]">{`Q&A`}</span>
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72421;622:80894;622:80877">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72421;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72421;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72421;619:76526">
                      <div className="absolute inset-[-0.25px_0]">
                        <img alt="" className="block max-w-none size-full" src={imgVector84} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative rounded-[12px] shrink-0" data-node-id="100:72422" data-name="list">
                <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I100:72422;619:76519">
                    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I100:72422;622:80894" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I100:72422;622:80894;622:80875">
                        <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I100:72422;622:80894;622:80876">
                          意见反馈
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I100:72422;622:80894;622:80877">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="I100:72422;622:80894;625:27108">
                          <div className="-scale-y-100 flex-none">
                            <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I100:72422;622:80894;625:27108;475:19904">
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
                    <div className="h-0 relative shrink-0 w-full" data-node-id="I100:72422;619:76526">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector85} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#bebebe33] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[10000px] shrink-0 w-[327px]" data-node-id="100:72423" data-name="btn">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] text-center whitespace-nowrap" data-node-id="I100:72423;404:9685">
              解除绑定
            </p>
          </div>
        </div>
      </div>
      <HomeIndicatorOnLight className="absolute bottom-0 h-[34px] left-0 w-[375px]" />
    </div>
  );
}
