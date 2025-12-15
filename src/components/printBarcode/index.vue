<template>
  <div>
    <div v-for="(code, index) in barcodes" :key="index">
      <svg :ref="'barcode' + index"></svg>
    </div>
  </div>
</template>

<script>
import JsBarcode from "jsbarcode";

export default {
  name: "BarcodePrint",
  props: {
    barcodes: {
      type: Array,
      required: true,
    },
  },
  mounted() {
    this.renderBarcodes();
  },
  watch: {
    barcodes() {
      this.$nextTick(() => {
        this.renderBarcodes();
      });
    },
  },
  methods: {
    renderBarcodes() {
      this.barcodes.forEach((code, index) => {
        const svgArray = this.$refs["barcode" + index];
        const svg = Array.isArray(svgArray) ? svgArray[0] : svgArray;
        if (svg && svg instanceof SVGSVGElement) {
          JsBarcode(svg, code, {
            format: "CODE128",
            width: 2.2,
            height: 80,
            lineColor: "#000",
            fontSize: 18,
            textMargin: 1,
            displayValue: true,
            textPosition: "bottom",
            fontOptions: "bold",
          });
        }
      });
    },
    // printBarcodes() {
    //   // 创建iframe打印
    //   let iframe = document.createElement("iframe");
    //   iframe.style.position = "absolute";
    //   iframe.style.width = "0";
    //   iframe.style.height = "0";
    //   iframe.style.border = "none";
    //   document.body.appendChild(iframe);

    //   let svgContents = "";
    //   this.barcodes.forEach((code, index) => {
    //     const svgRender = this.$refs["barcode" + index];
    //     const svg = Array.isArray(svgRender) ? svgRender[0] : svgRender;
    //     if (svg) {
    //       svgContents += svg.outerHTML + "<br/>";

    //     }
    //   });

    //   let printContent = `
    //     <html>
    //       <head>
    //         <title>打印条形码</title>
    //         <style>
    //           body { margin: 0; padding: 0; margin:0 auto; }
    //           svg { display: block; margin: 0 20px 0 0;}
    //         </style>
    //       </head>
    //       <body>${svgContents}</body>
    //     </html>`;

    //   const doc = iframe.contentWindow.document;
    //   doc.open();
    //   doc.write(printContent);
    //   doc.close();

    //   iframe.contentWindow.focus();
    //   iframe.contentWindow.print();

    //   setTimeout(() => {
    //     document.body.removeChild(iframe);
    //   }, 100);
    // },
  },
};
</script>

<style scoped>
svg {
  display: block; /* 页面不显示svg，只用于打印 */
}
@media print {
  @page {
    margin: 0;
    size: auto; /* 或者指定具体的宽度和高度，如 size: A4; */
  }
}
</style>