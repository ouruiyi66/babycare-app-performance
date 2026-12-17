const assetPathPrefix = "https://www.figma.com/api/mcp/asset/fe0be3ec-68b7-4840-8ce1-8055348fd7bb";
const imgEllipse2852 = `${assetPathPrefix}/3f9ca.png`;
const imgVector = `${assetPathPrefix}/3cd67.svg`;
const imgIcon24Px = `${assetPathPrefix}/dfd2c.svg`;
const imgEllipse2853 = `${assetPathPrefix}/cd0af.png`;
const imgEllipse2854 = `${assetPathPrefix}/635d9.png`;
const imgBorderStroke = `${assetPathPrefix}/ba828.svg`;
const imgCap = `${assetPathPrefix}/6d167.svg`;
const imgCapacity = `${assetPathPrefix}/f24bd.svg`;
const imgWifi = `${assetPathPrefix}/de0b5.svg`;
const imgCellularConnection = `${assetPathPrefix}/5849d.svg`;
const imgTime = `${assetPathPrefix}/23058.svg`;
const imgVector48 = `${assetPathPrefix}/53053.svg`;
const imgVector84 = `${assetPathPrefix}/b6474.svg`;

type ComponentProps = {
  className?: string;
  property1?: "图片";
};

function Component({ className, property1 = "图片" }: ComponentProps) {
  return (
    <div className={className || "overflow-clip relative rounded-[1000px] size-[40px]"} data-node-id="52:9999">
      <div className="absolute contents left-0 top-0" data-node-id="52:10000">
        <div className="absolute left-0 size-[40px] top-0" data-node-id="52:10001">
          <img alt="" className="absolute block inset-0 max-w-none size-full" height="40" src={imgEllipse2852} width="40" />
        </div>
        <div className="absolute bg-[#d9d9d9] left-px rounded-[42px] size-[40px] top-[27px]" data-node-id="52:10002" />
        <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18.08px] left-[calc(50%+0.14px)] top-[calc(50%-4.98px)] w-[18.27px]" data-node-id="52:10003" data-name="Vector">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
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

export default function Component4() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="169:63273" data-name="4、添加成功">
      <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="169:63274" data-name="顶部导航">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I169:63274;3645:78419">
          <div className="h-[44px] relative shrink-0 w-full" data-node-id="I169:63274;3645:78420" data-name="➤Status Bar">
            <div className="absolute contents right-[24px] top-[17px]" data-node-id="I169:63274;3645:78421" data-name="Battery">
              <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I169:63274;3645:78422" data-name="Border (Stroke)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
              </div>
              <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I169:63274;3645:78423" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I169:63274;3645:78424" data-name="Capacity">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
              </div>
            </div>
            <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I169:63274;3645:78425" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I169:63274;3645:78426" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
            <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I169:63274;3645:78427" data-name="Time Style">
              <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I169:63274;3645:78428" data-name="Time">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I169:63274;3645:78429" data-name="Component 1">
            <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I169:63274;3645:78430">
              <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I169:63274;3645:78431">
                <Icon24Px className="flex items-center justify-center relative shrink-0" />
              </div>
              <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I169:63274;3645:78433" data-name="Top标题">
                <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I169:63274;3645:78433;3644:78076">
                  我的宝宝
                </p>
              </div>
              <div className="h-[24px] relative shrink-0 w-[72px]" data-node-id="I169:63274;3645:78434" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[16px] top-[108px] w-[343px]" data-node-id="169:63275">
        <a className="bg-white content-stretch cursor-pointer flex flex-col items-start px-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="169:63276" data-name="卡片">
          <div className="relative rounded-[12px] shrink-0" data-node-id="169:63277" data-name="list">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
              <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63277;619:76519">
                <div className="content-stretch flex gap-[16px] items-center relative rounded-[12px] shrink-0 w-[311px]" data-node-id="I169:63277;622:80894" data-name="档案/家庭成员">
                  <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative" data-node-id="I169:63277;622:80894;625:16695">
                    <Component className="overflow-clip relative rounded-[1150px] shrink-0 size-[46px]" />
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[0] min-w-px not-italic relative text-left" data-node-id="I169:63277;622:80894;625:16697">
                      <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63277;622:80894;625:16698">
                        <p className="leading-[1.5]">吉吉</p>
                      </div>
                      <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center min-w-full relative shrink-0 text-[#999] text-[12px] w-[min-content]" data-node-id="I169:63277;622:80894;625:16699">
                        <p className="leading-[1.5]">男·0个月27天</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63277;622:80894;625:27578">
                    <div className="-scale-y-100 flex-none">
                      <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I169:63277;622:80894;625:27578;475:19904">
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
                <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63277;619:76526">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector84} />
                </div>
              </div>
            </div>
          </div>
        </a>
        <div className="bg-white content-stretch flex flex-col items-start px-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="169:63278" data-name="卡片">
          <div className="relative rounded-[12px] shrink-0" data-node-id="169:63279" data-name="list">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
              <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63279;619:76519">
                <div className="content-stretch flex gap-[16px] items-center relative rounded-[12px] shrink-0 w-[311px]" data-node-id="I169:63279;622:80894" data-name="档案/家庭成员">
                  <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative" data-node-id="I169:63279;622:80894;625:16695">
                    <div className="overflow-clip relative rounded-[1150px] shrink-0 size-[46px]" data-node-id="I169:63279;622:80894;625:16696" data-name="头像">
                      <div className="absolute contents left-0 top-0" data-node-id="I169:63279;622:80894;625:16696;552:40524">
                        <div className="absolute left-0 size-[46px] top-0" data-node-id="I169:63279;622:80894;625:16696;552:40525">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="46" src={imgEllipse2853} width="46" />
                        </div>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[0] min-w-px not-italic relative" data-node-id="I169:63279;622:80894;625:16697">
                      <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63279;622:80894;625:16698">
                        <p className="leading-[1.5]">兜兜</p>
                      </div>
                      <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center min-w-full relative shrink-0 text-[#999] text-[12px] w-[min-content]" data-node-id="I169:63279;622:80894;625:16699">
                        <p className="leading-[1.5]">女·3个月27天</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63279;622:80894;625:27578">
                    <div className="-scale-y-100 flex-none">
                      <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I169:63279;622:80894;625:27578;475:19904">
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
                <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63279;619:76526">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector84} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex flex-col items-start px-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="169:63280" data-name="卡片">
          <div className="relative rounded-[12px] shrink-0" data-node-id="169:63281" data-name="list">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
              <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63281;619:76519">
                <div className="content-stretch flex gap-[16px] items-center relative rounded-[12px] shrink-0 w-[311px]" data-node-id="I169:63281;622:80894" data-name="档案/家庭成员">
                  <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative" data-node-id="I169:63281;622:80894;625:16695">
                    <div className="overflow-clip relative rounded-[1150px] shrink-0 size-[46px]" data-node-id="I169:63281;622:80894;625:16696" data-name="头像">
                      <div className="absolute contents left-0 top-0" data-node-id="I169:63281;622:80894;625:16696;552:40524">
                        <div className="absolute left-0 size-[46px] top-0" data-node-id="I169:63281;622:80894;625:16696;552:40525">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="46" src={imgEllipse2854} width="46" />
                        </div>
                      </div>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[0] min-w-px not-italic relative" data-node-id="I169:63281;622:80894;625:16697">
                      <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63281;622:80894;625:16698">
                        <p className="leading-[1.5]">小壳宝</p>
                      </div>
                      <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center min-w-full relative shrink-0 text-[#999] text-[12px] w-[min-content]" data-node-id="I169:63281;622:80894;625:16699">
                        <p className="leading-[1.5]">女·3个月27天</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63281;622:80894;625:27578">
                    <div className="-scale-y-100 flex-none">
                      <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I169:63281;622:80894;625:27578;475:19904">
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
                <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63281;619:76526">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector84} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bottom-0 content-stretch flex flex-col items-start left-1/2 pt-[16px] w-[375px]" data-node-id="169:63282" data-name="底部固定操作区">
        <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-node-id="I169:63282;13:2930">
          <div className="bg-[#2f2f2f] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[10000px] shrink-0 w-[327px]" data-node-id="I169:63282;404:9727" data-name="btn">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#fefbf4] text-[16px] text-center whitespace-nowrap" data-node-id="I169:63282;404:9727;404:9683">
              添加宝宝
            </p>
          </div>
          <div className="h-[34px] relative shrink-0 w-full" data-node-id="I169:63282;13:2934" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
            <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I169:63282;13:2934;1:726" />
          </div>
        </div>
      </div>
    </div>
  );
}
