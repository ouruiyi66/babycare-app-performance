const assetPathPrefix = "https://www.figma.com/api/mcp/asset/846a7608-eda2-4f85-a494-1f2b8575bd54";
const imgIcon24Px = `${assetPathPrefix}/dfd2c.svg`;
const imgGroup2053140561 = `${assetPathPrefix}/cf860.svg`;
const imgEllipse251234 = `${assetPathPrefix}/fadaf.svg`;
const imgBorderStroke = `${assetPathPrefix}/ba828.svg`;
const imgCap = `${assetPathPrefix}/6d167.svg`;
const imgCapacity = `${assetPathPrefix}/f24bd.svg`;
const imgWifi = `${assetPathPrefix}/de0b5.svg`;
const imgCellularConnection = `${assetPathPrefix}/5849d.svg`;
const imgTime = `${assetPathPrefix}/23058.svg`;

function Icon24Px({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1:124" data-name="icon_24px/箭头">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Px} />
    </div>
  );
}

type ComponentProps = {
  className?: string;
  property1?: "未添加";
};

function Component({ className, property1 = "未添加" }: ComponentProps) {
  return (
    <div className={className || "relative rounded-[16px] size-[69px]"} data-node-id="140:44882">
      <div className="absolute bg-[#f7f7f7] left-0 rounded-[16px] size-[69px] top-0" data-node-id="140:44883" />
      <div className="absolute left-[21px] size-[26px] top-[22px]" data-node-id="140:44884">
        <div className="absolute inset-[-3.85%]">
          <img alt="" className="block max-w-none size-full" src={imgGroup2053140561} />
        </div>
      </div>
    </div>
  );
}

type PageTextareaProps = {
  className?: string;
  property1?: "默认";
};

function PageTextarea({ className, property1 = "默认" }: PageTextareaProps) {
  return (
    <div className={className || "content-stretch flex flex-col items-start overflow-clip relative rounded-[24px]"} data-node-id="52:26152">
      <div className="content-stretch flex flex-col items-center relative rounded-[24px] shrink-0" data-node-id="52:26153" data-name="卡片">
        <div className="bg-white content-stretch flex flex-col items-start pb-[16px] px-[16px] relative rounded-[16px] shrink-0 w-[343px]" data-node-id="52:26154" data-name="list">
          <div className="bg-white content-stretch flex flex-col gap-[32px] items-end pt-[16px] relative rounded-[12px] shrink-0 w-[311px]" data-node-id="52:26155" data-name="list3">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[311px]" data-node-id="52:26156">
              <div className="content-stretch flex items-start justify-between relative shrink-0 w-[311px]" data-node-id="52:26157" data-name="list内容">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="I52:26157;622:80812">
                  <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[#b8b8b8] text-[12px] w-[min-content]" data-node-id="I52:26157;622:80814">
                    <p className="leading-[1.5]">请具体描述你的建议，感谢你的支持～</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#b8b8b8] text-[10px] text-center whitespace-nowrap" data-node-id="52:26158">
              <p className="leading-[1.5]">0/200字</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Component6() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="169:63707" data-name="6、意见反馈_设备及功能">
      <div className="absolute h-[1035px] left-0 top-0 w-[375px]" data-node-id="169:63708" />
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[32px] items-center left-1/2 top-[108px] w-[375px]" data-node-id="169:63709">
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]" data-node-id="169:63710">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63711">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63711;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic relative shrink-0 text-[#111] text-[0px] whitespace-nowrap" data-node-id="I169:63711;619:78108">
                <span className="leading-[1.5] text-[16px]">{`反馈类别 `}</span>
                <span className="leading-[1.5] text-[10.32px]">*</span>
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col items-start px-[16px] py-[20px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63712" data-name="list">
            <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-node-id="169:63713">
              <div className="bg-[#2f2f2f] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63714" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="I169:63714;4541:153443">
                  设备及功能问题
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63715" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63715;4541:153441">
                  优化建议
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63716" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63716;4541:153441">
                  其他问题
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0" data-node-id="169:63717">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63718">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63718;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I169:63718;619:78108">
                选择设备
              </p>
            </div>
          </div>
          <a className="bg-white content-stretch cursor-pointer flex flex-col gap-[12px] items-center p-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63719" data-name="卡片">
            <div className="flex items-center justify-center relative shrink-0" data-node-id="169:63720">
              <div className="-scale-y-100 flex-none rotate-180">
                <div className="overflow-clip relative rounded-[33px] size-[24px]" data-name="icon_24px/服务功能">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[19px] top-1/2" data-node-id="I169:63720;552:40231">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="relative size-[19px]">
                        <div className="absolute inset-[-3.95%]">
                          <img alt="" className="block max-w-none size-full" src={imgEllipse251234} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-1/2 size-[12px] top-1/2" data-node-id="I169:63720;540:40224">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="overflow-clip relative size-[12px]" data-name="icon_20px">
                        <div className="-translate-x-1/2 absolute bg-[#111] h-[9px] left-1/2 top-[1.46px] w-[1.5px]" data-node-id="I169:63720;552:40229" />
                        <div className="-translate-x-1/2 absolute flex h-[1.5px] items-center justify-center left-1/2 top-[5.21px] w-[9px]" data-node-id="I169:63720;552:40230">
                          <div className="-scale-y-100 flex-none rotate-90">
                            <div className="bg-[#111] h-[9px] relative w-[1.5px]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[14px] text-left whitespace-nowrap" data-node-id="169:63721">
              <p className="leading-[1.5]">选择设备</p>
            </div>
          </a>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]" data-node-id="169:63723">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63724">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63724;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic relative shrink-0 text-[#111] text-[0px] whitespace-nowrap" data-node-id="I169:63724;619:78108">
                <span className="leading-[1.5] text-[16px]">{`问题类型 `}</span>
                <span className="leading-[1.5] text-[10.32px]">*</span>
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col items-start px-[16px] py-[20px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63725" data-name="list">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="169:63726">
              <div className="bg-[#2f2f2f] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63727" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="I169:63727;4541:153443">
                  连接问题
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63728" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63728;4541:153441">
                  配置问题
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63729" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63729;4541:153441">
                  功能问题
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63730" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63730;4541:153441">
                  其他问题
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]" data-node-id="169:63731">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63732">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63732;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic relative shrink-0 text-[#111] text-[0px] whitespace-nowrap" data-node-id="I169:63732;619:78108">
                <span className="leading-[1.5] text-[16px]">详细描述</span>
                <span className="leading-[1.5] text-[10.32px]">{` *`}</span>
              </p>
            </div>
          </div>
          <PageTextarea className="content-stretch flex flex-col items-start overflow-clip relative rounded-[24px] shrink-0" />
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]" data-node-id="169:63734">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63735">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63735;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I169:63735;619:78108">
                图片/视频
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="169:63736">
            <div className="content-stretch flex items-start relative shrink-0" data-node-id="169:63737">
              <Component className="relative rounded-[16px] shrink-0 size-[69px]" />
            </div>
            <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="169:63739" data-name="文字提醒">
              <div className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[0] not-italic relative shrink-0 text-[#999] text-[10px] w-[311px]" data-node-id="169:63740">
                <p className="leading-[1.5] mb-0">图片最多选择5张</p>
                <p className="leading-[1.5]">视频最多选择2个，每个不超过1分钟</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="169:63741" data-name="顶部导航">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I169:63741;3645:78419">
          <div className="h-[44px] relative shrink-0 w-full" data-node-id="I169:63741;3645:78420" data-name="➤Status Bar">
            <div className="absolute contents right-[24px] top-[17px]" data-node-id="I169:63741;3645:78421" data-name="Battery">
              <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I169:63741;3645:78422" data-name="Border (Stroke)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
              </div>
              <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I169:63741;3645:78423" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I169:63741;3645:78424" data-name="Capacity">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
              </div>
            </div>
            <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I169:63741;3645:78425" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I169:63741;3645:78426" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
            <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I169:63741;3645:78427" data-name="Time Style">
              <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I169:63741;3645:78428" data-name="Time">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I169:63741;3645:78429" data-name="Component 1">
            <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I169:63741;3645:78430">
              <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I169:63741;3645:78431">
                <Icon24Px className="flex items-center justify-center relative shrink-0" />
              </div>
              <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I169:63741;3645:78433" data-name="Top标题">
                <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I169:63741;3645:78433;3644:78076">
                  意见反馈
                </p>
              </div>
              <div className="h-[24px] relative shrink-0 w-[72px]" data-node-id="I169:63741;3645:78434" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-[-0.07px] content-stretch flex flex-col items-start left-[-0.32px] pt-[16px] w-[375px]" data-node-id="169:63742" data-name="底部固定操作区">
        <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-node-id="I169:63742;13:2930">
          <div className="bg-[#ececec] content-stretch flex h-[48px] items-center justify-center px-[16px] py-[10px] relative rounded-[10000px] shrink-0 w-[327px]" data-node-id="I169:63742;404:9727" data-name="btn">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[16px] text-[rgba(17,17,17,0.2)] text-center whitespace-nowrap" data-node-id="I169:63742;404:9727;573:53146">
              提交
            </p>
          </div>
          <div className="h-[34px] relative shrink-0 w-full" data-node-id="I169:63742;13:2934" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
            <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I169:63742;13:2934;1:726" />
          </div>
        </div>
      </div>
    </div>
  );
}
