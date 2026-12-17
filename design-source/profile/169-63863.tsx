const assetPathPrefix = "https://www.figma.com/api/mcp/asset/ca166ad1-135e-4da8-ae47-bea119b523b1";
const img = `${assetPathPrefix}/b23f0.svg`;
const imgIcon24Px = `${assetPathPrefix}/dfd2c.svg`;
const imgEllipse251305 = `${assetPathPrefix}/97c45.svg`;
const imgRectangle34627339 = `${assetPathPrefix}/3fb59.png`;
const imgGroup2053140561 = `${assetPathPrefix}/cf860.svg`;
const imgGroup2053140602 = `${assetPathPrefix}/af2f9.svg`;
const imgEllipse251350 = `${assetPathPrefix}/3fec5.svg`;
const imgBorderStroke = `${assetPathPrefix}/ba828.svg`;
const imgCap = `${assetPathPrefix}/6d167.svg`;
const imgCapacity = `${assetPathPrefix}/f24bd.svg`;
const imgWifi = `${assetPathPrefix}/de0b5.svg`;
const imgCellularConnection = `${assetPathPrefix}/5849d.svg`;
const imgTime = `${assetPathPrefix}/23058.svg`;

function Component({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[72px]"} data-node-id="52:10250" data-name="成功">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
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

function Icon16Px({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[16px]"} data-node-id="117:35189" data-name="icon_16px/叉">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[16px] top-1/2" data-node-id="117:35203">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251305} />
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[5.798px] top-1/2" data-node-id="117:35204">
        <div className="-rotate-135 -scale-y-100 flex-none">
          <div className="bg-white border border-solid border-white h-[7px] relative w-[1.2px]" />
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[5.798px] top-1/2" data-node-id="117:35205">
        <div className="-rotate-45 flex-none">
          <div className="bg-white border border-solid border-white h-[7px] relative w-[1.2px]" />
        </div>
      </div>
    </div>
  );
}

type Component1Props = {
  className?: string;
  property1?: "已添加" | "未添加";
};

function Component1({ className, property1 = "未添加" }: Component1Props) {
  const is = property1 === "未添加";
  const is1 = property1 === "已添加";
  return (
    <div className={className || `relative rounded-[16px] size-[69px] ${is ? "" : "bg-[#f7f7f7]"}`} id={is ? "node-140_44882" : "node-140_44878"}>
      <div className="absolute bg-[#f7f7f7] left-0 rounded-[16px] size-[69px] top-0" id={is ? "node-140_44883" : "node-140_44879"} />
      <div className={`absolute ${is ? "left-[21px] size-[26px] top-[22px]" : "flex items-center justify-center left-0 size-[69px] top-0"}`} id={is ? "node-140_44884" : "node-140_44880"}>
        <div className={is ? "absolute inset-[-3.85%]" : "-scale-y-100 flex-none rotate-180"}>
          {is1 && (
            <div className="relative size-[69px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle34627339} />
            </div>
          )}
          {is && <img alt="" className="block max-w-none size-full" src={imgGroup2053140561} />}
        </div>
      </div>
      {is1 && <Icon16Px className="absolute overflow-clip right-[-4px] size-[16px] top-[-4px]" />}
    </div>
  );
}

function Icon16Px1({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[16px]"} data-node-id="52:16824" data-name="icon_16px/切换">
      <div className="absolute h-[11px] left-[1.8px] top-[2.5px] w-[12.4px]" data-node-id="52:16838">
        <div className="absolute inset-[-3.98%_0]">
          <img alt="" className="block max-w-none size-full" src={imgGroup2053140602} />
        </div>
      </div>
    </div>
  );
}

export default function Component11() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="169:63863" data-name="11、意见反馈_提交成功">
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[32px] items-center left-1/2 top-[-122px] w-[375px]" data-node-id="169:63864">
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]" data-node-id="169:63865">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63866">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63866;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic relative shrink-0 text-[#111] text-[0px] whitespace-nowrap" data-node-id="I169:63866;619:78108">
                <span className="leading-[1.5] text-[16px]">{`反馈类别 `}</span>
                <span className="leading-[1.5] text-[10.32px]">*</span>
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col items-start px-[16px] py-[20px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63867" data-name="list">
            <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-node-id="169:63868">
              <div className="bg-[#2f2f2f] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63869" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="I169:63869;4541:153443">
                  设备及功能问题
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63870" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63870;4541:153441">
                  优化建议
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63871" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63871;4541:153441">
                  其他问题
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0" data-node-id="169:63872">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63873">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63873;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I169:63873;619:78108">
                选择设备
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex items-center justify-between p-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63874" data-name="卡片">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-node-id="169:63875">
              <div className="relative shrink-0 size-[40px]" data-node-id="169:63876" data-name="设备图">
                <div className="absolute left-0 size-[40px] top-0" data-node-id="I169:63876;2498:11925">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251350} />
                </div>
                <div className="absolute flex h-[37.014px] items-center justify-center left-[6.27px] top-[1.49px] w-[28.473px]" data-node-id="I169:63876;2498:11932">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="h-[37.014px] relative w-[28.473px]" data-name="猫">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img alt="" className="absolute h-[149.51%] left-[-24.29%] max-w-none top-[-25.3%] w-[145.71%]" src={imgRectangle34627339} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] h-[43px] items-start justify-center leading-[0] not-italic relative shrink-0 whitespace-nowrap" data-node-id="169:63877">
                <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#111] text-[14px]" data-node-id="169:63878">
                  <p className="leading-[1.5]">松果</p>
                </div>
                <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center relative shrink-0 text-[#999] text-[12px]" data-node-id="169:63879">
                  <p className="leading-[1.5]">KH DBA0605002263</p>
                </div>
              </div>
            </div>
            <Icon16Px1 className="relative shrink-0 size-[16px]" />
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]" data-node-id="169:63882">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63883">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63883;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic relative shrink-0 text-[#111] text-[0px] whitespace-nowrap" data-node-id="I169:63883;619:78108">
                <span className="leading-[1.5] text-[16px]">{`问题类型 `}</span>
                <span className="leading-[1.5] text-[10.32px]">*</span>
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col items-start px-[16px] py-[20px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63884" data-name="list">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="169:63885">
              <div className="bg-[#2f2f2f] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63886" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="I169:63886;4541:153443">
                  连接问题
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63887" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63887;4541:153441">
                  配置问题
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63888" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63888;4541:153441">
                  功能问题
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63889" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63889;4541:153441">
                  其他问题
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]" data-node-id="169:63890">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63891">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63891;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic relative shrink-0 text-[#111] text-[0px] whitespace-nowrap" data-node-id="I169:63891;619:78108">
                <span className="leading-[1.5] text-[16px]">详细描述</span>
                <span className="leading-[1.5] text-[10.32px]">{` *`}</span>
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[24px] shrink-0" data-node-id="169:63892" data-name="page_textarea">
            <div className="content-stretch flex flex-col items-center relative rounded-[24px] shrink-0" data-node-id="I169:63892;3577:48261" data-name="卡片">
              <div className="bg-white content-stretch flex flex-col items-start pb-[15px] px-[16px] relative rounded-[16px] shrink-0 w-[343px]" data-node-id="I169:63892;3577:48262" data-name="list">
                <div className="bg-white content-stretch flex flex-col gap-[32px] items-end pt-[16px] relative rounded-[12px] shrink-0 w-[311px]" data-node-id="I169:63892;3577:48263" data-name="list3">
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-[311px]" data-node-id="I169:63892;3577:48264">
                    <div className="content-stretch flex items-start justify-between relative shrink-0 w-[311px]" data-node-id="I169:63892;3577:48265" data-name="list内容">
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="I169:63892;3577:48267">
                        <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#111] text-[12px] w-[min-content]" data-node-id="I169:63892;3577:48269">
                          <p className="leading-[1.5]">设备突然连不上了，之前一直都能正常用。重新连了好几次还是失败，不知道是什么原因。</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#b8b8b8] text-[0px] text-center whitespace-nowrap" data-node-id="I169:63892;3577:48273">
                    <p className="text-[10px]">
                      <span className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic text-[#111]">40</span>
                      <span className="leading-[1.5]">/200字</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]" data-node-id="169:63893">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63894">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63894;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I169:63894;619:78108">
                图片/视频
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="169:63895">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-node-id="169:63896">
              <Component1 className="bg-[#f7f7f7] relative rounded-[16px] shrink-0 size-[69px]" property1="已添加" />
              <Component1 className="bg-[#f7f7f7] relative rounded-[16px] shrink-0 size-[69px]" property1="已添加" />
              <Component1 className="relative rounded-[16px] shrink-0 size-[69px]" />
            </div>
            <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="169:63900" data-name="文字提醒">
              <div className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[0] not-italic relative shrink-0 text-[#999] text-[10px] w-[311px]" data-node-id="169:63901">
                <p className="leading-[1.5] mb-0">图片最多选择5张</p>
                <p className="leading-[1.5]">视频最多选择2个，每个不超过1分钟</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-[-0.07px] content-stretch flex flex-col items-start left-[-0.32px] pt-[16px] w-[375px]" data-node-id="169:63902" data-name="底部固定操作区">
        <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-node-id="I169:63902;13:2930">
          <div className="bg-[var(--2f2f2f,#2f2f2f)] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[10000px] shrink-0 w-[327px]" data-node-id="I169:63902;404:9727" data-name="btn">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#fefbf4] text-[16px] text-center whitespace-nowrap" data-node-id="I169:63902;404:9727;404:9683">
              提交
            </p>
          </div>
          <div className="h-[34px] relative shrink-0 w-full" data-node-id="I169:63902;13:2934" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
            <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I169:63902;13:2934;1:726" />
          </div>
        </div>
      </div>
      <div className="absolute bg-white content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="169:63903" data-name="顶部导航">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I169:63903;3645:78419">
          <div className="h-[44px] relative shrink-0 w-full" data-node-id="I169:63903;3645:78420" data-name="➤Status Bar">
            <div className="absolute contents right-[24px] top-[17px]" data-node-id="I169:63903;3645:78421" data-name="Battery">
              <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I169:63903;3645:78422" data-name="Border (Stroke)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
              </div>
              <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I169:63903;3645:78423" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I169:63903;3645:78424" data-name="Capacity">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
              </div>
            </div>
            <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I169:63903;3645:78425" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I169:63903;3645:78426" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
            <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I169:63903;3645:78427" data-name="Time Style">
              <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I169:63903;3645:78428" data-name="Time">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I169:63903;3645:78429" data-name="Component 1">
            <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I169:63903;3645:78430">
              <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I169:63903;3645:78431">
                <Icon24Px className="flex items-center justify-center relative shrink-0" />
              </div>
              <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I169:63903;3645:78433" data-name="Top标题">
                <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I169:63903;3645:78433;3644:78076">
                  意见反馈
                </p>
              </div>
              <div className="h-[24px] relative shrink-0 w-[72px]" data-node-id="I169:63903;3645:78434" />
            </div>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.6)] h-[812px] left-1/2 top-1/2 w-[375px]" data-node-id="169:63904" />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white content-stretch flex flex-col items-center left-1/2 pt-[28px] rounded-[40px] top-[calc(50%+0.5px)] w-[311px]" data-node-id="169:63905" data-name="弹窗">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I169:63905;540:26789">
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="I169:63905;540:26790">
            <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-[255px]" data-node-id="I169:63905;6372:250242" data-name="内容">
              <Component className="relative shrink-0 size-[72px]" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center not-italic relative shrink-0 text-center w-full" data-node-id="I169:63905;6372:250250">
                <p className="font-['PingFang_SC:Medium'] leading-[1.4] max-w-[255px] relative shrink-0 text-[#111] text-[18px] w-full" data-node-id="I169:63905;6372:250251">
                  提交成功
                </p>
                <div className="font-['PingFang_SC:Regular'] leading-[0] max-w-[255px] relative shrink-0 text-[#666] text-[14px] w-full" data-node-id="I169:63905;6372:250252">
                  <p className="leading-[1.5] mb-0">我们已经收到您的反馈，感谢您的声音</p>
                  <p className="leading-[1.5]">客服热线：91234</p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start pb-[28px] pt-[32px] relative rounded-bl-[40px] rounded-br-[40px] shrink-0 w-[311px]" data-node-id="I169:63905;3581:73401" data-name="弹窗btn">
            <div className="content-stretch flex flex-col items-center px-[28px] relative shrink-0 w-full" data-node-id="I169:63905;3581:73401;3581:73304">
              <a className="bg-[#2f2f2f] content-stretch cursor-pointer flex h-[44px] items-center justify-center p-[10px] relative rounded-[10000px] shrink-0 w-[255px]" data-node-id="I169:63905;3581:73401;3581:73311" data-name="btn">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#fefbf4] text-[16px] text-center whitespace-nowrap" data-node-id="I169:63905;3581:73401;3581:73311;404:9722">
                  返回
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
