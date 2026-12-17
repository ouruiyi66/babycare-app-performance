const assetPathPrefix = "https://www.figma.com/api/mcp/asset/3a593680-bb49-486e-8fa0-b2681982b0e5";
const imgEllipse2852 = `${assetPathPrefix}/3f9ca.png`;
const imgVector = `${assetPathPrefix}/3cd67.svg`;
const imgIcon24Px = `${assetPathPrefix}/dfd2c.svg`;
const imgBorderStroke = `${assetPathPrefix}/ba828.svg`;
const imgCap = `${assetPathPrefix}/6d167.svg`;
const imgCapacity = `${assetPathPrefix}/f24bd.svg`;
const imgWifi = `${assetPathPrefix}/de0b5.svg`;
const imgCellularConnection = `${assetPathPrefix}/5849d.svg`;
const imgTime = `${assetPathPrefix}/23058.svg`;
const imgVector48 = `${assetPathPrefix}/53053.svg`;
const imgVector84 = `${assetPathPrefix}/6f543.svg`;
const imgVector85 = `${assetPathPrefix}/b6474.svg`;

type BtnProps = {
  className?: string;
  name?: "page" | "popup";
  property1?: "分区副按钮" | "主按钮";
  property2?: "单文案";
  propValue?: "light";
};

function Btn({ className, name = "page", property1 = "主按钮", property2 = "单文案", propValue = "light" }: BtnProps) {
  const isPopupAndAndAndLight = name === "popup" && property1 === "分区副按钮" && property2 === "单文案" && propValue === "light";
  return (
    <div className={className || `content-stretch flex items-center justify-center p-[10px] relative rounded-[10000px] ${isPopupAndAndAndLight ? "bg-[rgba(190,190,190,0.2)] h-[44px] w-[122px]" : "bg-[var(--2f2f2f,#2f2f2f)] h-[48px] w-[327px]"}`} id={isPopupAndAndAndLight ? "node-1_52" : "node-1_14"}>
      <p className={`[word-break:break-word] font-["PingFang_SC:Medium"] leading-[1.5] not-italic relative shrink-0 text-[16px] text-center whitespace-nowrap ${isPopupAndAndAndLight ? "text-[#111]" : "text-[#fefbf4]"}`} id={isPopupAndAndAndLight ? "node-1_53" : "node-1_15"}>
        {isPopupAndAndAndLight ? "取消" : "设备已重置"}
      </p>
    </div>
  );
}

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

export default function Component5() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="169:63295" data-name="5、宝宝信息_我添加的宝宝">
      <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="169:63296" data-name="顶部导航">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I169:63296;3645:78419">
          <div className="h-[44px] relative shrink-0 w-full" data-node-id="I169:63296;3645:78420" data-name="➤Status Bar">
            <div className="absolute contents right-[24px] top-[17px]" data-node-id="I169:63296;3645:78421" data-name="Battery">
              <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I169:63296;3645:78422" data-name="Border (Stroke)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
              </div>
              <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I169:63296;3645:78423" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I169:63296;3645:78424" data-name="Capacity">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
              </div>
            </div>
            <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I169:63296;3645:78425" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I169:63296;3645:78426" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
            <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I169:63296;3645:78427" data-name="Time Style">
              <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I169:63296;3645:78428" data-name="Time">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I169:63296;3645:78429" data-name="Component 1">
            <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I169:63296;3645:78430">
              <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I169:63296;3645:78431">
                <Icon24Px className="flex items-center justify-center relative shrink-0" />
              </div>
              <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I169:63296;3645:78433" data-name="Top标题">
                <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I169:63296;3645:78433;3644:78076">
                  宝宝信息
                </p>
              </div>
              <div className="h-[24px] relative shrink-0 w-[72px]" data-node-id="I169:63296;3645:78434" />
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bottom-0 content-stretch flex flex-col items-start left-1/2 pt-[16px] w-[375px]" data-node-id="169:63297" data-name="底部固定操作区">
        <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-node-id="I169:63297;13:2930">
          <div className="bg-[rgba(190,190,190,0.2)] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[10000px] shrink-0 w-[327px]" data-node-id="I169:63297;404:9727" data-name="btn">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] text-center whitespace-nowrap" data-node-id="I169:63297;404:9727;404:9685">
              删除宝宝
            </p>
          </div>
          <div className="h-[34px] relative shrink-0 w-full" data-node-id="I169:63297;13:2934" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
            <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I169:63297;13:2934;1:726" />
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute bg-white content-stretch flex flex-col items-center left-1/2 px-[16px] rounded-[24px] top-[174px] w-[343px]" data-node-id="169:63298" data-name="卡片">
        <div className="relative rounded-[12px] shrink-0" data-node-id="169:63299" data-name="list">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
            <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="169:63300">
              <div className="content-stretch flex h-[21px] items-center justify-between relative shrink-0 w-[311px]" data-node-id="169:63301" data-name="list内容">
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63301;4766:139483">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63301;4766:139484">
                    头像
                  </p>
                </div>
                <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I169:63301;4766:139485">
                  <Component className="overflow-clip relative rounded-[800px] shrink-0 size-[32px]" />
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63301;4766:139487">
                    <div className="-scale-y-100 flex-none">
                      <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I169:63301;4766:139487;475:19904">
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
              <div className="h-0 relative shrink-0 w-full" data-node-id="169:63302">
                <div className="absolute inset-[-0.25px_0]">
                  <img alt="" className="block max-w-none size-full" src={imgVector84} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative rounded-[12px] shrink-0" data-node-id="169:63303" data-name="list">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
            <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63303;619:76519">
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I169:63303;622:80894" data-name="list内容">
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63303;622:80894;622:80875">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63303;622:80894;622:80876">
                    昵称
                  </p>
                </div>
                <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I169:63303;622:80894;622:80877">
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[14px] whitespace-nowrap" data-node-id="I169:63303;622:80894;622:80878">
                    吉吉
                  </p>
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63303;622:80894;625:27108">
                    <div className="-scale-y-100 flex-none">
                      <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I169:63303;622:80894;625:27108;475:19904">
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
              <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63303;619:76526">
                <div className="absolute inset-[-0.25px_0]">
                  <img alt="" className="block max-w-none size-full" src={imgVector84} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative rounded-[12px] shrink-0" data-node-id="169:63304" data-name="list">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
            <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63304;619:76519">
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I169:63304;622:80894" data-name="list内容">
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63304;622:80894;622:80875">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63304;622:80894;622:80876">
                    性别
                  </p>
                </div>
                <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I169:63304;622:80894;622:80877">
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[14px] whitespace-nowrap" data-node-id="I169:63304;622:80894;622:80878">
                    男
                  </p>
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63304;622:80894;625:27108">
                    <div className="-scale-y-100 flex-none">
                      <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I169:63304;622:80894;625:27108;475:19904">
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
              <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63304;619:76526">
                <div className="absolute inset-[-0.25px_0]">
                  <img alt="" className="block max-w-none size-full" src={imgVector84} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative rounded-[12px] shrink-0" data-node-id="169:63305" data-name="list">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[20px] relative size-full">
            <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0" data-node-id="I169:63305;619:76519">
              <div className="content-stretch flex items-center justify-between relative shrink-0 w-[311px]" data-node-id="I169:63305;622:80894" data-name="list内容">
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="I169:63305;622:80894;622:80875">
                  <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] max-w-[269px] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63305;622:80894;622:80876">
                    生日
                  </p>
                </div>
                <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I169:63305;622:80894;622:80877">
                  <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#999] text-[14px] whitespace-nowrap" data-node-id="I169:63305;622:80894;622:80878">
                    2026年11月1日
                  </p>
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I169:63305;622:80894;625:27108">
                    <div className="-scale-y-100 flex-none">
                      <div className="relative size-[16px]" data-name="icon_16px/arrow&复制icon">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I169:63305;622:80894;625:27108;475:19904">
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
              <div className="h-0 relative shrink-0 w-full" data-node-id="I169:63305;619:76526">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector85} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex gap-[16px] items-center left-[16px] rounded-[12px] top-[108px] w-[279px]" data-node-id="169:63306" data-name="档案/家庭成员">
        <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative" data-node-id="I169:63306;625:16695">
          <Component className="overflow-clip relative rounded-[1150px] shrink-0 size-[46px]" />
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start justify-center leading-[0] min-w-px not-italic relative" data-node-id="I169:63306;625:16697">
            <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="I169:63306;625:16698">
              <p className="leading-[1.5]">吉吉</p>
            </div>
            <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center min-w-full relative shrink-0 text-[#999] text-[12px] w-[min-content]" data-node-id="I169:63306;625:16699">
              <p className="leading-[1.5]">我添加的宝宝</p>
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.6)] h-[812px] left-1/2 top-1/2 w-[375px]" data-node-id="169:63307" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white content-stretch flex flex-col items-center left-1/2 pt-[28px] rounded-[40px] top-[calc(50%-0.5px)] w-[311px]" data-node-id="169:63308" data-name="弹窗">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I169:63308;404:9330">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="I169:63308;118:5992">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center not-italic relative shrink-0 text-center w-[252px] whitespace-nowrap" data-node-id="I169:63308;540:26682" data-name="内容">
              <p className="font-['PingFang_SC:Medium'] leading-[1.4] max-w-[255px] relative shrink-0 text-[#111] text-[18px]" data-node-id="I169:63308;540:26682;540:26655">
                是否删除宝宝宝
              </p>
              <div className="font-['PingFang_SC:Regular'] leading-[0] max-w-[255px] relative shrink-0 text-[#666] text-[14px]" data-node-id="I169:63308;540:26682;540:26654">
                <p className="leading-[1.5] mb-0">删除后，宝宝档案将从当前家庭中移除</p>
                <p className="leading-[1.5]">设备中已记录的宝宝数据不会被删除</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pb-[28px] pt-[32px] relative rounded-bl-[40px] rounded-br-[40px] shrink-0 w-[311px]" data-node-id="I169:63308;3581:73330" data-name="弹窗btn">
            <div className="content-stretch flex gap-[11px] items-start justify-center px-[28px] relative shrink-0 w-full" data-node-id="I169:63308;3581:73330;3581:73317">
              <Btn className="bg-[rgba(190,190,190,0.2)] content-stretch flex flex-[1_0_0] h-[44px] items-center justify-center min-w-px p-[10px] relative rounded-[10000px]" name="popup" property1="分区副按钮" />
              <a className="bg-[var(--2f2f2f,#2f2f2f)] content-stretch cursor-pointer flex flex-[1_0_0] h-[44px] items-center justify-center min-w-px p-[10px] relative rounded-[10000px]" data-node-id="I169:63308;3581:73330;3581:73324" data-name="btn">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#fefbf4] text-[16px] text-center whitespace-nowrap" data-node-id="I169:63308;3581:73330;3581:73324;404:9703">
                  确认删除
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
