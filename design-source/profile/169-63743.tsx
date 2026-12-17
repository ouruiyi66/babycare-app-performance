const assetPathPrefix = "https://www.figma.com/api/mcp/asset/9709f9fc-6b1f-492b-b97a-2676ef27156b";
const imgIcon24Px = `${assetPathPrefix}/dfd2c.svg`;
const imgGroup2053140561 = `${assetPathPrefix}/cf860.svg`;
const imgGroup2053140602 = `${assetPathPrefix}/af2f9.svg`;
const img = `${assetPathPrefix}/3fb59.png`;
const imgEllipse251350 = `${assetPathPrefix}/3fec5.svg`;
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

function Icon16Px({ className }: { className?: string }) {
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

export default function Component10() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="169:63743" data-name="10、意见反馈_填写完成">
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[32px] items-center left-1/2 top-[108px] w-[375px]" data-node-id="169:63744">
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]" data-node-id="169:63745">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63746">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63746;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic relative shrink-0 text-[#111] text-[0px] whitespace-nowrap" data-node-id="I169:63746;619:78108">
                <span className="leading-[1.5] text-[16px]">{`反馈类别 `}</span>
                <span className="leading-[1.5] text-[10.32px]">*</span>
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col items-start px-[16px] py-[20px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63747" data-name="list">
            <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-node-id="169:63748">
              <div className="bg-[#2f2f2f] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63749" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="I169:63749;4541:153443">
                  设备及功能问题
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63750" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63750;4541:153441">
                  优化建议
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63751" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63751;4541:153441">
                  其他问题
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0" data-node-id="169:63752">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63753">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63753;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I169:63753;619:78108">
                选择设备
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex items-center justify-between p-[16px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63754" data-name="卡片">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-node-id="169:63755">
              <div className="relative shrink-0 size-[40px]" data-node-id="169:63756" data-name="设备图">
                <div className="absolute left-0 size-[40px] top-0" data-node-id="I169:63756;2498:11925">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse251350} />
                </div>
                <div className="absolute flex h-[37.014px] items-center justify-center left-[6.27px] top-[1.49px] w-[28.473px]" data-node-id="I169:63756;2498:11932">
                  <div className="-scale-y-100 flex-none rotate-180">
                    <div className="h-[37.014px] relative w-[28.473px]" data-name="猫">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img alt="" className="absolute h-[149.51%] left-[-24.29%] max-w-none top-[-25.3%] w-[145.71%]" src={img} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] h-[43px] items-start justify-center leading-[0] not-italic relative shrink-0 whitespace-nowrap" data-node-id="169:63757">
                <div className="flex flex-col font-['PingFang_SC:Medium'] justify-center relative shrink-0 text-[#111] text-[14px]" data-node-id="169:63758">
                  <p className="leading-[1.5]">松果</p>
                </div>
                <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center relative shrink-0 text-[#999] text-[12px]" data-node-id="169:63759">
                  <p className="leading-[1.5]">KH DBA0605002263</p>
                </div>
              </div>
            </div>
            <Icon16Px className="relative shrink-0 size-[16px]" />
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]" data-node-id="169:63762">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63763">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63763;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic relative shrink-0 text-[#111] text-[0px] whitespace-nowrap" data-node-id="I169:63763;619:78108">
                <span className="leading-[1.5] text-[16px]">{`问题类型 `}</span>
                <span className="leading-[1.5] text-[10.32px]">*</span>
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col items-start px-[16px] py-[20px] relative rounded-[24px] shrink-0 w-[343px]" data-node-id="169:63764" data-name="list">
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="169:63765">
              <div className="bg-[#2f2f2f] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63766" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="I169:63766;4541:153443">
                  连接问题
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63767" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63767;4541:153441">
                  配置问题
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63768" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63768;4541:153441">
                  功能问题
                </p>
              </div>
              <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center justify-center px-[12px] py-[10px] relative rounded-[16px] shrink-0" data-node-id="169:63769" data-name="反馈问题选项">
                <p className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[1.5] not-italic relative shrink-0 text-[#666] text-[12px] whitespace-nowrap" data-node-id="I169:63769;4541:153441">
                  其他问题
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]" data-node-id="169:63770">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63771">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63771;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[0] not-italic relative shrink-0 text-[#111] text-[0px] whitespace-nowrap" data-node-id="I169:63771;619:78108">
                <span className="leading-[1.5] text-[16px]">详细描述</span>
                <span className="leading-[1.5] text-[10.32px]">{` *`}</span>
              </p>
            </div>
          </div>
          <PageTextarea className="content-stretch cursor-pointer flex flex-col items-start overflow-clip relative rounded-[24px] shrink-0" />
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[343px]" data-node-id="169:63773">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63774">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[343px]" data-node-id="I169:63774;619:78107">
              <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#111] text-[16px] whitespace-nowrap" data-node-id="I169:63774;619:78108">
                图片/视频
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="169:63775">
            <div className="content-stretch flex items-start relative shrink-0" data-node-id="169:63776">
              <Component className="relative rounded-[16px] shrink-0 size-[69px]" />
            </div>
            <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="169:63778" data-name="文字提醒">
              <div className="[word-break:break-word] font-['PingFang_SC:Regular'] leading-[0] not-italic relative shrink-0 text-[#999] text-[10px] w-[311px]" data-node-id="169:63779">
                <p className="leading-[1.5] mb-0">图片最多选择5张</p>
                <p className="leading-[1.5]">视频最多选择2个，每个不超过1分钟</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-[-0.07px] content-stretch flex flex-col items-start left-[-0.32px] pt-[16px] w-[375px]" data-node-id="169:63780" data-name="底部固定操作区">
        <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 w-full" data-node-id="I169:63780;13:2930">
          <div className="bg-[var(--2f2f2f,#2f2f2f)] content-stretch flex h-[48px] items-center justify-center p-[10px] relative rounded-[10000px] shrink-0 w-[327px]" data-node-id="I169:63780;404:9727" data-name="btn">
            <p className="[word-break:break-word] font-['PingFang_SC:Medium'] leading-[1.5] not-italic relative shrink-0 text-[#fefbf4] text-[16px] text-center whitespace-nowrap" data-node-id="I169:63780;404:9727;404:9683">
              提交
            </p>
          </div>
          <div className="h-[34px] relative shrink-0 w-full" data-node-id="I169:63780;13:2934" data-name="iPhone X/Home Indicator/Home Indicator - On Light">
            <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I169:63780;13:2934;1:726" />
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="169:63781" data-name="顶部导航">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I169:63781;3645:78419">
          <div className="h-[44px] relative shrink-0 w-full" data-node-id="I169:63781;3645:78420" data-name="➤Status Bar">
            <div className="absolute contents right-[24px] top-[17px]" data-node-id="I169:63781;3645:78421" data-name="Battery">
              <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I169:63781;3645:78422" data-name="Border (Stroke)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
              </div>
              <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I169:63781;3645:78423" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I169:63781;3645:78424" data-name="Capacity">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
              </div>
            </div>
            <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I169:63781;3645:78425" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I169:63781;3645:78426" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
            <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I169:63781;3645:78427" data-name="Time Style">
              <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I169:63781;3645:78428" data-name="Time">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I169:63781;3645:78429" data-name="Component 1">
            <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I169:63781;3645:78430">
              <div className="content-stretch flex items-center relative shrink-0 w-[72px]" data-node-id="I169:63781;3645:78431">
                <Icon24Px className="flex items-center justify-center relative shrink-0" />
              </div>
              <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I169:63781;3645:78433" data-name="Top标题">
                <p className="[word-break:break-word] absolute font-['FZLanTingHei-DB-GBK:Regular'] inset-0 leading-[1.4] not-italic text-[#111] text-[16px] text-center" data-node-id="I169:63781;3645:78433;3644:78076">
                  意见反馈
                </p>
              </div>
              <div className="h-[24px] relative shrink-0 w-[72px]" data-node-id="I169:63781;3645:78434" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[1035px] left-0 top-0 w-[375px]" data-node-id="169:63782" />
    </div>
  );
}
