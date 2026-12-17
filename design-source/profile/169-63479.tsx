const assetPathPrefix = "https://www.figma.com/api/mcp/asset/f991f9f8-aa82-4766-bf92-a608143f3fa0";
const imgFrame = `${assetPathPrefix}/8659f.svg`;
const imgIcon24Px = `${assetPathPrefix}/dfd2c.svg`;
const imgImage6346722 = `${assetPathPrefix}/692a3.png`;
const imgEllipse2852 = `${assetPathPrefix}/4f030.png`;
const imgBorderStroke = `${assetPathPrefix}/ba828.svg`;
const imgCap = `${assetPathPrefix}/6d167.svg`;
const imgCapacity = `${assetPathPrefix}/f24bd.svg`;
const imgWifi = `${assetPathPrefix}/de0b5.svg`;
const imgCellularConnection = `${assetPathPrefix}/5849d.svg`;
const imgTime = `${assetPathPrefix}/23058.svg`;
const imgVector48 = `${assetPathPrefix}/53053.svg`;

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

function Icon16Px({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[16px]"} data-node-id="140:44633" data-name="icon_16px/扫码">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[16px] top-1/2" data-node-id="140:44634" data-name="Frame">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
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

export default function Component6() {
  return (
    <div className="bg-[#f7f7f7] relative size-full" data-node-id="169:63479" data-name="6、选择邀请方式">
      <div className="absolute content-stretch flex flex-col items-start left-0 top-0 w-[375px]" data-node-id="169:63492" data-name="顶部导航">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="I169:63492;3645:78445">
          <div className="h-[44px] relative shrink-0 w-full" data-node-id="I169:63492;3645:78446" data-name="➤Status Bar">
            <div className="absolute contents right-[24px] top-[17px]" data-node-id="I169:63492;3645:78447" data-name="Battery">
              <div className="absolute h-[11px] right-[26px] top-[17px] w-[22px]" data-node-id="I169:63492;3645:78448" data-name="Border (Stroke)">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBorderStroke} />
              </div>
              <div className="absolute h-[4px] right-[24px] top-[21px] w-px" data-node-id="I169:63492;3645:78449" data-name="Cap">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCap} />
              </div>
              <div className="absolute h-[7px] right-[28px] top-[19px] w-[18px]" data-node-id="I169:63492;3645:78450" data-name="Capacity">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCapacity} />
              </div>
            </div>
            <div className="absolute h-[11px] right-[53px] top-[17px] w-[15px]" data-node-id="I169:63492;3645:78451" data-name="Wifi">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[11px] right-[73px] top-[18px] w-[17px]" data-node-id="I169:63492;3645:78452" data-name="Cellular Connection">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
            </div>
            <div className="absolute inset-[32.18%_82.4%_24.14%_3.2%] overflow-clip" data-node-id="I169:63492;3645:78453" data-name="Time Style">
              <div className="-translate-y-1/2 absolute h-[11px] left-[12px] right-[14px] top-[calc(50%-1.11px)]" data-node-id="I169:63492;3645:78454" data-name="Time">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTime} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[44px] items-start justify-center px-[16px] py-[3px] relative shrink-0 w-full" data-node-id="I169:63492;3645:78455" data-name="Component 1">
            <div className="content-stretch flex h-[39px] items-center relative shrink-0" data-node-id="I169:63492;3645:78456">
              <a className="content-stretch cursor-pointer flex items-center relative shrink-0 w-[72px]" data-node-id="I169:63492;3645:78457">
                <Icon24Px className="flex items-center justify-center relative shrink-0" />
              </a>
              <div className="h-[22px] relative shrink-0 w-[199px]" data-node-id="I169:63492;3645:78459" data-name="Top标题" />
              <div className="h-[24px] relative shrink-0 w-[72px]" data-node-id="I169:63492;3645:78460" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[16px] top-[108px] w-[343px]" data-node-id="169:63493">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic relative shrink-0" data-node-id="169:63494">
          <p className="font-['PingFang_SC:Medium'] leading-[1.5] relative shrink-0 text-[#111] text-[22px] whitespace-nowrap" data-node-id="169:63495">
            选择邀请方式
          </p>
          <div className="flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] relative shrink-0 text-[#666] text-[14px] w-[335px]" data-node-id="169:63496">
            <p className="leading-[1.5]">成功邀请后，对方可加入Lio的家庭</p>
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[16px] items-start left-1/2 top-[186px] w-[343px]" data-node-id="169:63497">
        <div className="bg-white content-stretch flex flex-col items-start p-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="169:63498">
          <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0" data-node-id="169:63499">
            <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-node-id="169:63500">
              <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] min-w-px not-italic relative text-[#111] text-[14px]" data-node-id="169:63501">
                <p className="leading-[1.5]">二维码扫码邀请</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-node-id="169:63502">
              <div className="content-stretch flex flex-col gap-[8px] items-center relative shrink-0 w-full" data-node-id="169:63503">
                <div className="relative shrink-0 size-[214px]" data-node-id="169:63504">
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute border-7 border-solid border-white h-[200.485px] left-1/2 rounded-[4px] top-[calc(50%+0.24px)] w-[200px]" data-node-id="169:63505" data-name="image 6346722">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full" src={imgImage6346722} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="169:63506">
                  <Icon16Px className="overflow-clip relative shrink-0 size-[16px]" />
                  <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#999] text-[0px] whitespace-nowrap" data-node-id="169:63508">
                    <p className="text-[12px]">
                      <span className="leading-[1.5]">使用</span>
                      <span className="[word-break:break-word] font-['Babycare_type_TEXT:Medium'] leading-[1.5] not-italic text-[#999]">Babycare</span>
                      <span className="leading-[1.5]">应用扫码加入家庭</span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="backdrop-blur-[10px] bg-[#fafafa] content-stretch flex gap-[10px] h-[42px] items-center px-[16px] py-[10px] relative rounded-[16px] shrink-0 w-[311px]" data-node-id="169:63509">
                <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[0px] w-[205px]" data-node-id="169:63511">
                  <p className="text-[12px]">
                    <span className="leading-[1.5]">二维码</span>
                    <span className="leading-[1.5] text-[#111]">7天</span>
                    <span className="leading-[1.5]">内有效；分享只能被接受</span>
                    <span className="leading-[1.5] text-[#111]">1</span>
                    <span className="leading-[1.5]">次</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[24px] shrink-0 w-full" data-node-id="169:63512">
          <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="169:63513">
            <div className="h-[21px] relative shrink-0 w-full" data-node-id="169:63514">
              <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['PingFang_SC:Medium'] justify-center leading-[0] left-0 not-italic text-[#111] text-[14px] top-[10.5px] whitespace-nowrap" data-node-id="169:63515">
                <p className="leading-[1.5]">其他方式邀请</p>
              </div>
            </div>
            <div className="content-stretch flex gap-[16px] items-center relative rounded-[12px] shrink-0 w-full" data-node-id="169:63516">
              <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-w-px relative" data-node-id="169:63517">
                <div className="relative shrink-0 size-[36px]" data-node-id="169:63518">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="36" src={imgEllipse2852} width="36" />
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-w-px relative" data-node-id="169:63519">
                  <div className="[word-break:break-word] flex flex-col font-['PingFang_SC:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#111] text-[14px] whitespace-nowrap" data-node-id="169:63520">
                    <p className="leading-[1.5]">微信好友</p>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="169:63521" data-name="icon_16px/arrow&复制icon">
                <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[11px] items-center justify-center left-1/2 top-1/2 w-[5px]" data-node-id="I169:63521;475:19904">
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
      <Component className="absolute bottom-0 content-stretch flex flex-col items-start left-0 w-[375px]" />
    </div>
  );
}
