declare module 'd3-org-chart' {
  // This is a basic typing. For full typing, a more detailed d.ts file would be needed.
  export class OrgChart {
    constructor();
    container(selector: string): this;
    data(data: any[] | null): this;
    nodeHeight(height: number): this;
    nodeWidth(width: number): this;
    children(accessor: (d: any) => any[]): this;
    nodeContent(formatter: (d: any, i: number, arr: any[], state: any) => string): this;
    render(): this;
    expandAll(): this;
    onNodeClick(handler: (nodeId: any) => void): this;
    fit(): this;
    compact(value: boolean): this;
    nodeUpdate(callback: (d: any) => void): this;
    linkUpdate(callback: (d: any) => void): this;
    initialZoom(zoom: number): this;
  }
}
